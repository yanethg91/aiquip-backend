#!/usr/bin/env node
/**
 * Verificación del contrato: ejecuta todas las operaciones GraphQL extraídas
 * del frontend contra el backend y reporta las que fallan.
 */
const fs = require('fs');
const contract = JSON.parse(fs.readFileSync('/home/z/my-project/scripts/frontend_contract.json', 'utf8'));

const URL = 'http://localhost:8888/graphql';

async function runQuery(query, variables) {
  const res = await fetch(URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  return res.json();
}

// plantilla de args según tipos declarados
function argValue(type) {
  const t = type.replace(/!$/, '');
  switch (t) {
    case 'PaginateDTO':
    case 'IPaginateDTO':
      return { skip: 0, take: 5 };
    case 'String': return 'x';
    case 'Int': return 1;
    case 'Boolean': return true;
    case 'ID': return '00000000-0000-0000-0000-000000000000';
    case '[String!]': case '[String]': return ['x'];
    case '[ID!]': case '[ID]': return ['00000000-0000-0000-0000-000000000000'];
    case 'Float': return 1;
    case 'Upload': return null;
    default: return 'x';
  }
}

function buildOp(op) {
  const vars = (op.opArgs || [])
    .map((a) => `$${a.name}: ${a.type}`)
    .join(', ');
  const rootArgs = (op.rootArgs || [])
    .map((a) => `${a}: $${a}`)
    .join(', ');
  const varValues = {};
  for (const a of op.opArgs || []) {
    const v = argValue(a.type);
    if (v !== null) varValues[a.name] = v;
  }
  // para operaciones de raíz escalares sin selección
  const hasSelection = true;
  const query = `${op.kind} TestOp${vars ? `(${vars})` : ''} { ${op.root}${rootArgs ? `(${rootArgs})` : ''} __typename }`;
  return { query, varValues };
}

(async () => {
  // deduplicar por raíz (una prueba por raíz basta para validar el esquema)
  const seen = new Set();
  const tests = [];
  for (const op of contract.operations) {
    if (!op.root) continue;
    if (seen.has(op.root + '|' + op.kind)) continue;
    seen.add(op.root + '|' + op.kind);
    tests.push(op);
  }
  console.log(`Probando ${tests.length} operaciones únicas (de ${contract.operations.length})...`);

  let ok = 0, fail = 0;
  const failures = [];
  const BATCH = 10;
  for (let i = 0; i < tests.length; i += BATCH) {
    const chunk = tests.slice(i, i + BATCH);
    await Promise.all(
      chunk.map(async (op) => {
        const { query, varValues } = buildOp(op);
        try {
          const data = await runQuery(query, varValues);
          if (data.errors) {
            const msg = data.errors.map((e) => e.message).join(' | ');
            // valores inválidos de argumentos cuentan como esquema presente
            if (/Variable "\$|must be|Cannot query field|Cannot determine/.test(msg)) {
              fail++;
              failures.push({ root: op.root, kind: op.kind, msg: msg.slice(0, 200) });
            } else {
              ok++;
            }
          } else {
            ok++;
          }
        } catch (e) {
          fail++;
          failures.push({ root: op.root, kind: op.kind, msg: e.message });
        }
      }),
    );
  }
  console.log(`\nOK: ${ok}  FALLAN: ${fail}`);
  const byKind = {};
  for (const f of failures) {
    const key = f.msg.includes('Cannot query field') ? 'CAMPO_INEXISTENTE' : 'ARGUMENTO/VALIDACIÓN';
    (byKind[key] ||= []).push(f);
  }
  for (const [k, list] of Object.entries(byKind)) {
    console.log(`\n=== ${k} (${list.length}) ===`);
    for (const f of list.slice(0, 60)) {
      console.log(`  [${f.kind}] ${f.root}: ${f.msg.slice(0, 140)}`);
    }
  }
  fs.writeFileSync('/home/z/my-project/scripts/contract-failures.json', JSON.stringify(failures, null, 1));
})();
