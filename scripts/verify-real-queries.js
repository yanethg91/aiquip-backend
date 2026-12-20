#!/usr/bin/env node
/**
 * Verificación real del contrato: extrae las queries completas (con selecciones)
 * de los archivos *.queries.ts del frontend y las ejecuta contra el backend.
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = '/home/z/my-project/aiquip-workspace/aiquip-frontend/src/app';
const URL = 'http://localhost:8888/graphql';

// extraer documentos query completos (sin mutaciones destructivas)
function extractQueries() {
  const out = [];
  const files = execSync(`grep -rl "query " ${ROOT} --include="*.ts"`, { encoding: 'utf8' })
    .split('\n')
    .filter(Boolean);
  for (const fp of files) {
    const txt = fs.readFileSync(fp, 'utf8');
    // localizar `query NAME(...) { ... }` dentro de gql`` — extraer hasta la llave de cierre balanceada
    const re = /query\s+(\w+)\s*\(/g;
    let m;
    while ((m = re.exec(txt)) !== null) {
      const start = m.index;
      // encontrar la llave que abre tras los paréntesis
      const braceIdx = txt.indexOf('{', m.index + m[0].length + txt.slice(m.index + m[0].length).indexOf(')') );
      // enfoque simple: escanear balance de llaves desde el primer {
      let i = m.index;
      while (txt[i] !== '{') i++;
      let depth = 0, j = i;
      for (; j < txt.length; j++) {
        if (txt[j] === '{') depth++;
        else if (txt[j] === '}') {
          depth--;
          if (depth === 0) break;
        }
      }
      const doc = txt.slice(m.index, j + 1);
      // capturar variables declaradas
      const varMatch = doc.match(/query\s+\w+\s*\(([^)]*)\)/);
      out.push({ name: m[1], doc, file: path.relative(ROOT, fp), vars: varMatch ? varMatch[1] : '' });
      re.lastIndex = j;
    }
  }
  return out;
}

function seedIds() {
  return {
    anyId: '00000000-0000-0000-0000-000000000000',
    empty: [],
  };
}

function buildVariables(varDecls) {
  const vars = {};
  if (!varDecls) return vars;
  const decls = varDecls.split(',').map((s) => s.trim()).filter(Boolean);
  for (const d of decls) {
    const mm = d.match(/\$\s*(\w+)\s*:\s*([^\s]+?)(!)?$/);
    if (!mm) continue;
    const [, name, type, bang] = mm;
    const t = type.replace(/!$/, '');
    if (t === 'PaginateDTO' || t === 'IPaginateDTO') vars[name] = { skip: 0, take: 5 };
    else if (t === 'String' || t === 'ID') vars[name] = '00000000-0000-0000-0000-000000000000';
    else if (t === 'Int') vars[name] = 1;
    else if (t === 'Boolean') vars[name] = true;
    else if (t === '[String!]') vars[name] = ['00000000-0000-0000-0000-000000000000'];
    else if (t === '[ID!]') vars[name] = ['00000000-0000-0000-0000-000000000000'];
    else vars[name] = null;
    if (!bang && vars[name] === null) delete vars[name];
  }
  return vars;
}

(async () => {
  const queries = extractQueries().filter((q) => !/approve|deny|remove|delete|create|update|upload|generate/i.test(q.name));
  const seen = new Set();
  const unique = queries.filter((q) => {
    const key = q.doc.replace(/\s+/g, ' ');
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  console.log(`Ejecutando ${unique.length} queries reales del frontend...`);
  let ok = 0, fail = 0;
  const failures = [];
  for (const q of unique) {
    const vars = buildVariables(q.vars);
    try {
      const res = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q.doc, variables: vars }),
      });
      const data = await res.json();
      if (data.errors) {
        fail++;
        const msg = data.errors.map((e) => e.message).join(' | ').slice(0, 260);
        failures.push({ name: q.name, file: q.file, msg });
      } else {
        ok++;
      }
    } catch (e) {
      fail++;
      failures.push({ name: q.name, file: q.file, msg: e.message });
    }
  }
  console.log(`\nOK: ${ok}  FALLAN: ${fail}`);
  const seenMsg = new Set();
  for (const f of failures) {
    const key = f.msg.slice(0, 80);
    if (seenMsg.has(key)) continue;
    seenMsg.add(key);
    console.log(`  ${f.name} (${f.file}): ${f.msg}`);
  }
  fs.writeFileSync('/home/z/my-project/scripts/query-failures.json', JSON.stringify(failures, null, 1));
})();
