"""Conecta los servicios con los DTOs concretos generados.
Mapea query del resolver -> this.service.metodo -> método del servicio,
y reescribe la construcción new PaginateOutDto(...) al DTO concreto.
"""
import os
import re

ROOT = 'src/ai-quip'
changed_services = 0

# 1. construir mapa (módulo, serviceMethod) -> concreteDto leyendo resolvers
qmap = {}  # (module_dir, serviceMethod) -> concreteDto
for root, dirs, files in os.walk(ROOT):
    if 'coverage' in root: continue
    for fn in files:
        if not fn.endswith('.resolver.ts'): continue
        rp = os.path.join(root, fn)
        rt = open(rp, encoding='utf-8', errors='ignore').read()
        # bloques de query con concrete DTO
        for m in re.finditer(r"@(?:Query|Mutation)\(\(\) => (\w+PaginateOutDto)[^)]*\)\s*async (\w+)\(.*?\)\s*\{(.*?)\n  \}", rt, re.S):
            concrete, qname, body = m.group(1), m.group(2), m.group(3)
            sm = re.search(r"this\.\w+\.(async )?(\w+)\(", body)
            if not sm: continue
            smethod = sm.group(2)
            qmap[(root, smethod)] = concrete

print('mapeo query->servicio:', len(qmap))

def ensure_import(t, symbol, module_path, current_dir):
    if re.search(r"import\s*\{[^}]*\b" + symbol + r"\b[^}]*\}\s*from\s*'" + re.escape(module_path) + "'", t):
        return t
    rel = os.path.relpath(module_path, current_dir).replace('\\', '/')
    if not rel.startswith('.'):
        rel = './' + rel
    m = re.search(r"import\s*\{([^}]+)\}\s*from\s*'" + re.escape(rel) + "';", t)
    if m:
        names = [x.strip() for x in m.group(1).split(',') if x.strip()]
        if symbol not in names:
            names.append(symbol)
            t = t[:m.start()] + "import {\n  " + ",\n  ".join(sorted(set(names))) + ",\n} from '" + rel + "';" + t[m.end():]
    else:
        lines = t.split('\n')
        idx = 0
        for i, l in enumerate(lines):
            if l.startswith('import'):
                idx = i
        lines.insert(idx + 1, f"import {{ {symbol} }} from '{rel}';")
        t = '\n'.join(lines)
    return t

# 2. reescribir servicios
for root, dirs, files in os.walk(ROOT):
    if 'coverage' in root: continue
    for fn in files:
        if not fn.endswith('.service.ts'): continue
        sp = os.path.join(root, fn)
        st = open(sp, encoding='utf-8', errors='ignore').read()
        if 'new PaginateOutDto(' not in st and 'PaginateOutDto<' not in st: continue
        orig = st
        # por cada método con Promise<PaginateOutDto<XxxDto>>
        method_pat = re.compile(r"(async (\w+)\(.*?\): Promise<PaginateOutDto<(\w+)>>\s*\{)", re.S)
        for m in method_pat.finditer(st):
            header, mname, itemdto = m.group(1), m.group(2), m.group(3)
            concrete = qmap.get((root, mname))
            if not concrete:
                # crear un concreto para este método si no existe (caso servicio interno)
                concrete = f"{mname[0].upper() + mname[1:]}PaginateOutDto"
            # límites del método: hasta el próximo '\n  async ' o fin
            start = m.start(1)
            next_m = re.search(r"\n  async |\n\}", st[start + 10:])
            end = start + 10 + next_m.start() if next_m else len(st)
            block = st[start:end]
            new_block = block.replace(f"Promise<PaginateOutDto<{itemdto}>>", concrete)
            new_block = new_block.replace("new PaginateOutDto(", f"new {concrete}(")
            st = st[:start] + new_block + st[end:]
            # import del concreto
            # buscar el archivo del concreto en el módulo
            concrete_file = None
            for cr, cd, cfs in os.walk(root):
                for cf in cfs:
                    if cf.endswith('.ts') and f"class {concrete} " in open(os.path.join(cr, cf), encoding='utf-8', errors='ignore').read().replace('\t', ' '):
                        concrete_file = os.path.join(cr, cf)
                        break
                if concrete_file: break
            if concrete_file:
                rel = os.path.relpath(concrete_file, root).replace('\\', '/')
                if not rel.startswith('.'):
                    rel = './' + rel
                if f"from '{rel}'" not in st:
                    lines = st.split('\n')
                    idx = 0
                    for i, l in enumerate(lines):
                        if l.startswith('import'):
                            idx = i
                    lines.insert(idx + 1, f"import {{ {concrete} }} from '{rel}';")
                    st = '\n'.join(lines)
        if st != orig:
            open(sp, 'w', encoding='utf-8').write(st)
            changed_services += 1

print('servicios reescritos:', changed_services)
