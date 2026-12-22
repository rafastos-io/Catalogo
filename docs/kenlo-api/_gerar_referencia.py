"""Gera REFERENCIA.md a partir de openapi-v2.yaml (Kenlo Open API v2).

Uso:  python docs/kenlo-api/_gerar_referencia.py
Para atualizar: baixe de novo https://kenlo-open-api-prd.kenlo.io/docs/openapi-v2-redoc.yaml
para openapi-v2.yaml e rode este script. Nada aqui é escrito à mão.
"""
import json
import pathlib
import sys

import yaml

AQUI = pathlib.Path(__file__).resolve().parent
SPEC = yaml.safe_load((AQUI / "openapi-v2.yaml").read_text(encoding="utf-8"))
COMP = SPEC.get("components", {})
METODOS = ("get", "post", "put", "patch", "delete")


def ref(obj):
    """Resolve $ref locais (#/components/...)."""
    seen = 0
    while isinstance(obj, dict) and "$ref" in obj and seen < 20:
        parts = obj["$ref"].lstrip("#/").split("/")
        cur = SPEC
        for p in parts:
            cur = cur[p]
        obj = cur
        seen += 1
    return obj


def ref_name(obj):
    if isinstance(obj, dict) and "$ref" in obj:
        return obj["$ref"].split("/")[-1]
    return None


def tipo(s):
    s0 = s
    s = ref(s)
    nome = ref_name(s0)
    if not isinstance(s, dict):
        return str(s)
    if "oneOf" in s or "anyOf" in s:
        return " | ".join(tipo(x) for x in s.get("oneOf", s.get("anyOf")))
    if "allOf" in s:
        return " & ".join(tipo(x) for x in s["allOf"])
    t = s.get("type", "object" if "properties" in s else "")
    if isinstance(t, list):
        t = "|".join(t)
    if t == "array":
        return f"array<{tipo(s.get('items', {}))}>"
    extra = []
    if s.get("format"):
        extra.append(s["format"])
    if "enum" in s:
        extra.append("enum: " + ", ".join(f"`{e}`" for e in s["enum"]))
    base = nome or t or "any"
    return base + (f" ({'; '.join(extra)})" if extra else "")


def limpa(txt):
    return (txt or "").strip()


def uma_linha(txt):
    return " ".join(limpa(txt).split()).replace("|", "\\|")


def restricoes(s):
    s = ref(s)
    out = []
    for k in ("default", "minimum", "maximum", "minLength", "maxLength", "pattern", "example", "maxItems", "minItems"):
        if isinstance(s, dict) and k in s:
            out.append(f"{k}={json.dumps(s[k], ensure_ascii=False)}")
    return "; ".join(out)


def tabela_schema(s, prof=0, visto=None, max_prof=4):
    """Tabela achatada de campos (caminho.pontuado)."""
    visto = visto or set()
    linhas = []

    def anda(sch, prefixo, req, nivel):
        nome = ref_name(sch)
        sch = ref(sch)
        if not isinstance(sch, dict) or nivel > max_prof:
            return
        if nome and nome in visto_local[0] and nivel > 0:
            return
        if "allOf" in sch:
            for sub in sch["allOf"]:
                anda(sub, prefixo, req, nivel)
            return
        for chave in ("oneOf", "anyOf"):
            if chave in sch and "properties" not in sch:
                for i, sub in enumerate(sch[chave]):
                    linhas.append((f"{prefixo or '(raiz)'} — variante {i+1}", tipo(sub), "", "", uma_linha(ref(sub).get("description", "") if isinstance(ref(sub), dict) else "")))
                    anda(sub, prefixo, req, nivel + 1)
                return
        if sch.get("type") == "array" or "items" in sch:
            anda(sch.get("items", {}), prefixo + "[]", req, nivel)
            return
        props = sch.get("properties", {})
        obrig = set(sch.get("required", []))
        for k, v in props.items():
            caminho = f"{prefixo}.{k}" if prefixo else k
            vr = ref(v)
            desc = uma_linha(vr.get("description", "")) if isinstance(vr, dict) else ""
            linhas.append((caminho, tipo(v), "sim" if k in obrig else "", restricoes(v), desc))
            sub = vr
            if isinstance(sub, dict) and (sub.get("properties") or sub.get("items") or sub.get("allOf") or sub.get("oneOf")):
                n = ref_name(v) or ref_name(sub.get("items", {}) if isinstance(sub.get("items"), dict) else None)
                if n:
                    visto_local[0] = visto_local[0] | {n}
                anda(v, caminho, k in obrig, nivel + 1)
        ap = sch.get("additionalProperties")
        if isinstance(ap, dict) and ap:
            linhas.append((f"{prefixo}.{{chave}}" if prefixo else "{chave}", tipo(ap), "", "", uma_linha(ref(ap).get("description", ""))))

    visto_local = [set(visto)]
    anda(s, "", False, prof)
    if not linhas:
        return f"_Tipo: {tipo(s)}_\n"
    out = ["| Campo | Tipo | Obrig. | Restrições/ex. | Descrição |", "|---|---|---|---|---|"]
    for c, t, r, x, d in linhas:
        out.append(f"| `{c}` | {t.replace('|', '\\|')} | {r} | {x.replace('|', '\\|')} | {d} |")
    return "\n".join(out) + "\n"


def exemplos(media):
    out = []
    if "example" in media:
        out.append(("exemplo", media["example"]))
    for nome, ex in (media.get("examples") or {}).items():
        ex = ref(ex)
        if "value" in ex:
            out.append((ex.get("summary") or nome, ex["value"]))
    txt = ""
    for nome, val in out:
        corpo = json.dumps(val, ensure_ascii=False, indent=2)
        if len(corpo) > 6000:
            corpo = corpo[:6000] + "\n... (truncado; ver openapi-v2.yaml)"
        txt += f"\n_Exemplo — {nome}:_\n```json\n{corpo}\n```\n"
    return txt


def bloco_op(path, metodo, op, params_path):
    w = []
    sid = op.get("operationId", "")
    w.append(f"### `{metodo.upper()} {path}`")
    w.append(f"**{limpa(op.get('summary'))}**" + (f" — operationId `{sid}`" if sid else ""))
    sec = op.get("security", SPEC.get("security"))
    if sec == []:
        w.append("\n_Autenticação: nenhuma (rota pública)._")
    elif sec:
        w.append("\n_Autenticação: " + " OU ".join(" + ".join(d.keys()) for d in sec) + "_")
    if op.get("deprecated"):
        w.append("\n> ⚠️ **DEPRECATED**")
    for k, v in op.items():
        if k.startswith("x-"):
            w.append(f"\n_{k}_: `{json.dumps(v, ensure_ascii=False)[:500]}`")
    if op.get("description"):
        w.append("\n" + limpa(op["description"]))
    params = [ref(p) for p in params_path + op.get("parameters", [])]
    if params:
        w.append("\n**Parâmetros**\n")
        w.append("| Nome | Em | Tipo | Obrig. | Restrições/ex. | Descrição |")
        w.append("|---|---|---|---|---|---|")
        for p in params:
            schema = p.get("schema", {})
            w.append(f"| `{p['name']}` | {p['in']} | {tipo(schema).replace('|', '\\|')} | {'sim' if p.get('required') else ''} | {restricoes(schema).replace('|', '\\|')} | {uma_linha(p.get('description', ''))} |")
    rb = op.get("requestBody")
    if rb:
        rb = ref(rb)
        w.append(f"\n**Corpo da requisição**{' (obrigatório)' if rb.get('required') else ''}")
        if rb.get("description"):
            w.append("\n" + limpa(rb["description"]))
        for ct, media in rb.get("content", {}).items():
            w.append(f"\nContent-Type `{ct}` — schema `{tipo(media.get('schema', {}))}`\n")
            w.append(tabela_schema(media.get("schema", {})))
            w.append(exemplos(media))
    resps = op.get("responses", {})
    if resps:
        w.append("\n**Respostas**\n")
        for cod, r in resps.items():
            nome = ref_name(r)
            r = ref(r)
            w.append(f"- **{cod}**" + (f" (`{nome}`)" if nome else "") + f" — {uma_linha(r.get('description', ''))}")
            for h, hv in (r.get("headers") or {}).items():
                hv = ref(hv)
                w.append(f"  - header `{h}`: {uma_linha(hv.get('description', ''))}")
        for cod, r in resps.items():
            r = ref(r)
            for ct, media in (r.get("content") or {}).items():
                if str(cod).startswith("2"):
                    w.append(f"\n**Corpo da resposta {cod}** (`{ct}`) — schema `{tipo(media.get('schema', {}))}`\n")
                    w.append(tabela_schema(media.get("schema", {})))
                    w.append(exemplos(media))
    return "\n".join(w) + "\n\n---\n"


def main():
    out = []
    info = SPEC["info"]
    out.append(f"# Kenlo Open API v2 — Referência completa (gerada)\n")
    out.append(f"> Gerado automaticamente de `openapi-v2.yaml` (versão da spec `{info.get('version')}`, OpenAPI `{SPEC.get('openapi')}`) por `_gerar_referencia.py`. Não edite à mão.\n")
    out.append(f"Servidor: " + ", ".join(f"`{s['url']}` ({s.get('description','')})" for s in SPEC.get("servers", [])) + "\n")
    out.append("Fonte: https://kenlo-open-api-prd.kenlo.io/docs/v2.html\n")

    # índice
    out.append("## Índice de operações\n")
    out.append("| Grupo | Método | Caminho | Resumo |")
    out.append("|---|---|---|---|")
    por_tag = {}
    for path, ops in SPEC["paths"].items():
        for m, op in ops.items():
            if m in METODOS:
                tag = (op.get("tags") or ["(sem tag)"])[0]
                por_tag.setdefault(tag, []).append((path, m, op, ops.get("parameters", [])))
                out.append(f"| {tag} | {m.upper()} | `{path}` | {uma_linha(op.get('summary',''))} |")
    out.append("")

    out.append("## Introdução oficial (texto da Kenlo, na íntegra)\n")
    out.append(limpa(info.get("description")).replace("\n# ", "\n### ").replace("\n## ", "\n#### "))
    out.append("")

    tags = {t["name"]: t for t in SPEC.get("tags", [])}
    for tag in list(tags) + [t for t in por_tag if t not in tags]:
        if tag not in por_tag and tag != "Webhooks":
            continue
        out.append(f"## {tag}\n")
        if tag in tags and tags[tag].get("description"):
            out.append(limpa(tags[tag]["description"]) + "\n")
        for path, m, op, pp in por_tag.get(tag, []):
            out.append(bloco_op(path, m, op, pp))
        if tag == "Webhooks":
            for nome, item in (SPEC.get("x-webhooks") or {}).items():
                for m, op in item.items():
                    if m in METODOS:
                        out.append(bloco_op(f"(webhook) {nome}", m, op, []))

    out.append("## Schemas (components.schemas)\n")
    for nome, s in COMP.get("schemas", {}).items():
        out.append(f"### `{nome}`\n")
        if isinstance(s, dict) and s.get("description"):
            out.append(limpa(s["description"]) + "\n")
        out.append(tabela_schema({"$ref": f"#/components/schemas/{nome}"}, visto={nome}, max_prof=2))

    out.append("## Respostas reutilizáveis (components.responses)\n")
    for nome, r in COMP.get("responses", {}).items():
        out.append(f"- **`{nome}`** — {uma_linha(r.get('description',''))}")
    out.append("\n## Parâmetros reutilizáveis (components.parameters)\n")
    out.append("| Nome | Em | Tipo | Descrição |\n|---|---|---|---|")
    for nome, p in COMP.get("parameters", {}).items():
        out.append(f"| `{p.get('name', nome)}` | {p.get('in')} | {tipo(p.get('schema', {})).replace('|', '\\|')} | {uma_linha(p.get('description',''))} |")

    destino = AQUI / "REFERENCIA.md"
    destino.write_text("\n".join(out) + "\n", encoding="utf-8")
    print(f"ok: {destino} ({destino.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    sys.exit(main())
