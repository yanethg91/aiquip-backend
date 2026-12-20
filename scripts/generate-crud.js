#!/usr/bin/env node
/**
 * Generador de módulos CRUD estándar del backend aiQuip.
 * Genera entity.ts, input.ts, service.ts, resolver.ts y module.ts por módulo
 * siguiendo el contrato exacto del frontend (raíces y argumentos GraphQL).
 *
 * Uso: node scripts/generate-crud.js
 */
const fs = require('fs');
const path = require('path');
const { MODULES } = require('./spec-modules');
const { RECORDS } = require('./spec-records');

const BASE = path.join(__dirname, '..', 'src', 'modules');

const REL_IMPORTS = {
  Country: ['CountryModule', 'nomenclators/country/country.module'],
  Province: ['ProvinceModule', 'nomenclators/province/province.module'],
  Uom: ['UomModule', 'uom/uom.module'],
  EquipmentType: ['EquipmentTypeModule', 'nomenclators/equipment-type/equipment-type.module'],
  EquipmentGroup: ['EquipmentGroupModule', 'nomenclators/equipment-group/equipment-group.module'],
  Brand: ['BrandModule', 'nomenclators/brand/brand.module'],
  FuelType: ['FuelTypeModule', 'nomenclators/fuel-type/fuel-type.module'],
  OilType: ['OilTypeModule', 'nomenclators/oil-type/oil-type.module'],
  GreaseType: ['GreaseTypeModule', 'nomenclators/grease-type/grease-type.module'],
};

function relImport(modDir, target) {
  // targets bajo src/ (common/...) → subir un nivel más que para módulos internos
  const depth = modDir.split('/').length;
  const ups = target.startsWith('common/') || target.startsWith('seed/') ? depth + 1 : depth;
  return '../'.repeat(ups) + target;
}
function kebab(s) { return s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').toLowerCase(); }
function pascal(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function camel(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
function gqlType(f) {
  switch (f.type) {
    case 'number': return 'Number';
    case 'boolean': return 'Boolean';
    case 'date': return 'Date';
    case 'json': return 'GraphQLJSON';
    default: return 'String';
  }
}
function tsType(f) {
  switch (f.type) {
    case 'number': return 'number';
    case 'boolean': return 'boolean';
    case 'date': return 'Date';
    case 'json': return 'any';
    default: return 'string';
  }
}
function colType(f) {
  switch (f.type) {
    case 'number': return "'decimal', { precision: 18, scale: 4, nullable: true }";
    case 'boolean': return "'boolean', { nullable: true }";
    case 'date': return "'datetime', { nullable: true }";
    case 'json': return "'json', { nullable: true }";
    default: return "'text', { nullable: true }";
  }
}
function enumDecl(en, vals) {
  return `export enum ${en} {\n${vals.map((v) => `  ${v.replace(/[^A-Z0-9]/g, '_')} = '${v}',`).join('\n')}\n}\n\n`;
}

function genModule(mod) {
  const out = {};
  const e = mod.entity;
  const camelE = camel(e);
  const isInt = (mod.idType ?? 'uuid') === 'int';
  const arg = mod.argName ?? 'paginationDto';

  const plainFields = (mod.fields ?? []).filter((f) => !f.relation);
  const relFields = (mod.fields ?? []).filter((f) => !!f.relation);
  const impEntities = [...new Set(relFields.map((f) => f.relation))];
  const enumFields = (mod.fields ?? []).filter((f) => !!f.enumVals);

  // ---------- entity ----------
  let entity = `import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';\nimport { GraphQLJSON } from 'graphql-scalars';\nimport { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn`;
  if (mod.timestamps) entity += `, CreateDateColumn, UpdateDateColumn`;
  entity += ` } from 'typeorm';\n`;
  if (impEntities.length) {
    const entPath = REL_IMPORTS[impEntities[0]][1].replace('.module', '.entity');
    entity += `import { ${impEntities.join(', ')} } from '${relImport(mod.dir, entPath)}';\n`;
  }
  entity += `\n`;
  if (mod.enumField) {
    const en = pascal(mod.enumField.name) + 'Enum';
    entity += enumDecl(en, mod.enumField.vals) + `registerEnumType(${en}, { name: '${en}' });\n\n`;
  }
  for (const f of enumFields) {
    const en = pascal(f.name) + 'Enum';
    entity += enumDecl(en, f.enumVals) + `registerEnumType(${en}, { name: '${en}' });\n\n`;
  }
  entity += `@ObjectType('${e}')\n@Entity({ name: '${mod.table}' })\nexport class ${e} {\n`;
  entity += isInt
    ? `  @PrimaryGeneratedColumn('increment')\n  @Field(() => ID)\n  id: number;\n\n`
    : `  @PrimaryGeneratedColumn('uuid')\n  @Field(() => ID)\n  id: string;\n\n`;
  for (const f of plainFields) {
    entity += `  @Column(${colType(f)})\n  @Field(() => ${gqlType(f)}, { nullable: true })\n  ${f.name}: ${tsType(f)};\n\n`;
  }
  for (const f of relFields) {
    const propName = f.name.startsWith('relation:') ? f.name.slice('relation:'.length) : f.name;
    entity += `  @ManyToOne(() => ${f.relation}, { nullable: true })\n  @JoinColumn({ name: '${camel(f.relation)}Id' })\n  @Field(() => ${f.relation}, { nullable: true })\n  ${propName}: ${f.relation};\n\n`;
  }
  if (mod.enumField) {
    const en = pascal(mod.enumField.name) + 'Enum';
    entity += `  @Column('simple-enum', { enum: ${en}, nullable: true })\n  @Field(() => ${en}, { nullable: true })\n  ${mod.enumField.name}: ${en};\n\n`;
  }
  for (const f of enumFields) {
    const en = pascal(f.name) + 'Enum';
    entity += `  @Column('simple-enum', { enum: ${en}, nullable: true })\n  @Field(() => ${en}, { nullable: true })\n  ${f.name}: ${en};\n\n`;
  }
  for (const j of mod.json ?? []) {
    entity += `  @Column('json', { nullable: true })\n  @Field(() => GraphQLJSON, { nullable: true })\n  ${j}: any;\n\n`;
  }
  if (mod.timestamps) {
    entity += `  @CreateDateColumn()\n  @Field(() => Date, { nullable: true })\n  createdAt: Date;\n\n  @UpdateDateColumn()\n  @Field(() => Date, { nullable: true })\n  updatedAt: Date;\n`;
  }
  entity += `}\n`;
  out[path.join(mod.dir, `${kebab(e)}.entity.ts`)] = entity;

  // ---------- input ----------
  let input = `import { Field, ID, InputType } from '@nestjs/graphql';\nimport { GraphQLJSON } from 'graphql-scalars';\n`;
  if (impEntities.length || mod.enumField || enumFields.length) {
    input += `import { ${e}`;
    if (mod.enumField) input += `, ${pascal(mod.enumField.name)}Enum`;
    for (const f of enumFields) input += `, ${pascal(f.name)}Enum`;
    input += ` } from './${kebab(e)}.entity';\n`;
  }
  const writeInput = (clsName, withId) => {
    let s = `\n@InputType()\nexport class ${clsName} {\n`;
    if (withId) s += `  @Field(() => ID)\n  id: ${isInt ? 'number' : 'string'};\n`;
    for (const f of plainFields) s += `  @Field(() => ${gqlType(f)}, { nullable: true })\n  ${f.name}?: ${tsType(f)};\n`;
    for (const f of relFields) s += `  @Field(() => String, { nullable: true, description: 'id de ${f.relation}' })\n  ${f.name.startsWith('relation:') ? f.name.slice('relation:'.length) : f.name}Id?: string;\n`;
    if (mod.enumField) s += `  @Field(() => ${pascal(mod.enumField.name)}Enum, { nullable: true })\n  ${mod.enumField.name}?: ${pascal(mod.enumField.name)}Enum;\n`;
    for (const f of enumFields) s += `  @Field(() => ${pascal(f.name)}Enum, { nullable: true })\n  ${f.name}?: ${pascal(f.name)}Enum;\n`;
    for (const j of mod.json ?? []) s += `  @Field(() => GraphQLJSON, { nullable: true })\n  ${j}?: any;\n`;
    s += `}\n`;
    return s;
  };
  input += writeInput(`Create${e}Input`, false) + writeInput(`Update${e}Input`, true);
  if (!plainFields.length && !relFields.length && !mod.json?.length && !mod.enumField && !enumFields.length) {
    input = `import { Field, ID, InputType } from '@nestjs/graphql';\n\n@InputType()\nexport class Create${e}Input {\n  @Field(() => GraphQLJSON, { nullable: true })\n  data?: any;\n}\n\n@InputType()\nexport class Update${e}Input {\n  @Field(() => ID)\n  id: ${isInt ? 'number' : 'string'};\n\n  @Field(() => GraphQLJSON, { nullable: true })\n  data?: any;\n}\n`;
  }
  out[path.join(mod.dir, `${kebab(e)}.input.ts`)] = input;

  // ---------- service ----------
  out[path.join(mod.dir, `${kebab(e)}.service.ts`)] = `import { Injectable } from '@nestjs/common';\nimport { InjectRepository } from '@nestjs/typeorm';\nimport { Repository } from 'typeorm';\nimport { PaginatedCrudService } from '${relImport(mod.dir, 'common/types/paginated-crud.service')}';\nimport { PaginateDTO } from '${relImport(mod.dir, 'common/dto/paginate.dto')}';\nimport { ${e} } from './${kebab(e)}.entity';\n\n@Injectable()\nexport class ${e}Service extends PaginatedCrudService<${e}> {\n  constructor(@InjectRepository(${e}) repo: Repository<${e}>) {\n    super(repo, '${camelE}');\n  }\n\n  async findPaginated(dto?: PaginateDTO) {\n    return this.findAllPagination(dto);\n  }\n}\n`;

  // ---------- resolver ----------
  const cArg = mod.create?.arg ?? `create${e}`;
  const cAlt = mod.create?.altArg;
  const uAlt = mod.update?.altArg;
  const rmArg = mod.remove.arg;
  const rmType = mod.remove.type;
  const idTs = isInt ? 'number' : 'string';

  let resolver = `import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';\nimport { ${e} } from './${kebab(e)}.entity';\nimport { ${e}Service } from './${kebab(e)}.service';\nimport { Create${e}Input, Update${e}Input } from './${kebab(e)}.input';\nimport { PaginateDTO } from '${relImport(mod.dir, 'common/dto/paginate.dto')}';\n\n@ObjectType('${e}Page')\nexport class ${e}Page {\n  @Field(() => Int)\n  count: number;\n\n  @Field(() => [${e}], { nullable: 'items' })\n  items: ${e}[];\n}\n\n@Resolver(() => ${e})\nexport class ${e}Resolver {\n  constructor(private readonly service: ${e}Service) {}\n\n`;

  if (mod.altArgName) {
    resolver += `
  @Query(() => ${e}Page, { name: '${mod.root}' })
  async ${mod.root}(
    @Args('${arg}', { nullable: true }) ${arg}?: PaginateDTO,
    @Args('${mod.altArgName}', { nullable: true }) ${mod.altArgName}?: PaginateDTO,
  ) {
    return this.service.findPaginated(${arg} ?? ${mod.altArgName});
  }
`;
  } else {
    resolver += `
  @Query(() => ${e}Page, { name: '${mod.root}' })
  async ${mod.root}(@Args('${arg}', { nullable: true }) ${arg}?: PaginateDTO) {
    return this.service.findPaginated(${arg});
  }
`;
  }

  if (mod.extraRoots?.length) {
    for (const extra of mod.extraRoots) {
      resolver += `
  @Query(() => ${e}Page, { name: '${extra}' })
  async ${extra}(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }
`;
    }
  }

  resolver += `
  @Mutation(() => ${e}, { name: '${mod.create.root}' })
  async ${mod.create.root}(${cAlt
    ? `@Args('${mod.create.arg}', { nullable: true }) ${mod.create.arg}?: Create${e}Input, @Args('${cAlt}', { nullable: true }) ${cAlt}?: Create${e}Input`
    : `@Args('${cArg}') input: Create${e}Input`}) {
    return this.service.create(${cAlt ? `(${mod.create.arg} ?? ${cAlt}) as Create${e}Input` : 'input'});
  }

  @Mutation(() => ${e}, { name: '${mod.update.root}' })
  async ${mod.update.root}(${uAlt
    ? `@Args('${mod.update.arg}', { nullable: true }) ${mod.update.arg}?: Update${e}Input, @Args('${uAlt}', { nullable: true }) ${uAlt}?: Update${e}Input`
    : `@Args('${mod.update.arg}') input: Update${e}Input`}) {
    return this.service.update(${uAlt ? `(${mod.update.arg} ?? ${uAlt}) as Update${e}Input` : 'input'});
  }
`;

  const genRemove = (rm) => {
    const nm = rm.arg;
    if (rm.type === 'ids') {
      return `
  @Mutation(() => Boolean, { name: '${rm.root}' })
  async ${rm.root}(@Args('${nm}', { type: () => [ID], nullable: true }) ${nm}: ${idTs}[]) {
    return this.service.remove(${nm} ?? []);
  }
`;
    }
    return `
  @Mutation(() => Boolean, { name: '${rm.root}' })
  async ${rm.root}(@Args('${nm}', { type: () => ID }) ${nm}: ${idTs}) {
    return this.service.remove([${nm}]);
  }
`;
  };
  resolver += genRemove(mod.remove);
  if (mod.removeAlt) resolver += genRemove(mod.removeAlt);
  resolver += `}\n`;
  out[path.join(mod.dir, `${kebab(e)}.resolver.ts`)] = resolver;

  // ---------- module ----------
  let moduleFile = `import { Module } from '@nestjs/common';\nimport { TypeOrmModule } from '@nestjs/typeorm';\nimport { ${e} } from './${kebab(e)}.entity';\nimport { ${e}Service } from './${kebab(e)}.service';\nimport { ${e}Resolver } from './${kebab(e)}.resolver';\n`;
  const relMods = impEntities.map((r) => REL_IMPORTS[r]).filter(Boolean);
  for (const [name, p] of relMods) {
    moduleFile += `import { ${name} } from '${relImport(mod.dir, p)}';\n`;
  }
  moduleFile += `\n@Module({\n  imports: [TypeOrmModule.forFeature([${e}])${relMods.length ? `, ${relMods.map((m) => m[0]).join(', ')}` : ''}],\n  providers: [${e}Service, ${e}Resolver${relMods.length ? relMods.map((m) => `, ${m[0]}`).join('') : ''}],\n  exports: [${e}Service],\n})\nexport class ${e}Module {}\n`;
  out[path.join(mod.dir, `${kebab(e)}.module.ts`)] = moduleFile;

  return { mod, out };
}

function genRecord(rec) {
  const out = {};
  const e = rec.entity;
  const camelE = camel(e);
  const isInt = (rec.idType ?? 'uuid') === 'int';
  const idTs = isInt ? 'number' : 'string';

  let entity = `import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';\nimport { GraphQLJSON } from 'graphql-scalars';\nimport { Column, Entity, PrimaryGeneratedColumn`;
  if (rec.timestamps) entity += `, CreateDateColumn, UpdateDateColumn`;
  entity += ` } from 'typeorm';\n`;
  entity += `\n`;
  if (rec.enumField) {
    const en = pascal(rec.enumField.name) + 'Enum';
    entity += enumDecl(en, rec.enumField.vals) + `registerEnumType(${en}, { name: '${en}' });\n\n`;
  }
  entity += `@ObjectType('${e}')\n@Entity({ name: '${rec.table}' })\nexport class ${e} {\n`;
  entity += isInt
    ? `  @PrimaryGeneratedColumn('increment')\n  @Field(() => ID)\n  id: number;\n\n`
    : `  @PrimaryGeneratedColumn('uuid')\n  @Field(() => ID)\n  id: string;\n\n`;
  for (const f of rec.fields ?? []) {
    entity += `  @Column('text', { nullable: true })\n  @Field(() => String, { nullable: true })\n  ${f}: string;\n\n`;
  }
  for (const f of rec.numbers ?? []) {
    entity += `  @Column('decimal', { precision: 18, scale: 4, nullable: true })\n  @Field(() => Number, { nullable: true })\n  ${f}: number;\n\n`;
  }
  for (const f of rec.dates ?? []) {
    entity += `  @Column('datetime', { nullable: true })\n  @Field(() => Date, { nullable: true })\n  ${f}: Date;\n\n`;
  }
  for (const f of rec.datesNullable ?? []) {
    entity += `  @Column('datetime', { nullable: true })\n  @Field(() => Date, { nullable: true })\n  ${f}: Date;\n\n`;
  }
  for (const f of rec.nullableStrings ?? []) {
    entity += `  @Column('text', { nullable: true })\n  @Field(() => String, { nullable: true })\n  ${f}: string;\n\n`;
  }
  if (rec.enumField) {
    const en = pascal(rec.enumField.name) + 'Enum';
    entity += `  @Column('simple-enum', { enum: ${en}, nullable: true, default: '${rec.enumField.vals[0]}' })\n  @Field(() => ${en}, { nullable: true })\n  ${rec.enumField.name}: ${en};\n\n`;
  }
  for (const j of rec.json ?? []) {
    entity += `  @Column('json', { nullable: true })\n  @Field(() => GraphQLJSON, { nullable: true })\n  ${j}: any;\n\n`;
  }
  if (rec.timestamps) {
    entity += `  @CreateDateColumn()\n  @Field(() => Date, { nullable: true })\n  createdAt: Date;\n\n  @UpdateDateColumn()\n  @Field(() => Date, { nullable: true })\n  updatedAt: Date;\n`;
  }
  entity += `}\n`;
  out[path.join(rec.dir, `${kebab(e)}.entity.ts`)] = entity;

  let input = `import { Field, ID, InputType } from '@nestjs/graphql';\nimport { GraphQLJSON } from 'graphql-scalars';\n`;
  if (rec.enumField) input += `import { ${pascal(rec.enumField.name)}Enum } from './${kebab(e)}.entity';\n`;
  const recInput = (clsName, withId) => {
    let s = `\n@InputType()\nexport class ${clsName} {\n`;
    if (withId) s += `  @Field(() => ID)\n  id: ${idTs};\n`;
    for (const f of rec.fields ?? []) s += `  @Field(() => String, { nullable: true })\n  ${f}?: string;\n`;
    for (const f of rec.numbers ?? []) s += `  @Field(() => Number, { nullable: true })\n  ${f}?: number;\n`;
    for (const f of rec.dates ?? []) s += `  @Field(() => Date, { nullable: true })\n  ${f}?: Date;\n`;
    for (const f of rec.datesNullable ?? []) s += `  @Field(() => Date, { nullable: true })\n  ${f}?: Date;\n`;
    for (const f of rec.nullableStrings ?? []) s += `  @Field(() => String, { nullable: true })\n  ${f}?: string;\n`;
    if (rec.enumField) s += `  @Field(() => ${pascal(rec.enumField.name)}Enum, { nullable: true })\n  ${rec.enumField.name}?: ${pascal(rec.enumField.name)}Enum;\n`;
    for (const j of rec.json ?? []) s += `  @Field(() => GraphQLJSON, { nullable: true })\n  ${j}?: any;\n`;
    s += `}\n`;
    return s;
  };
  input += recInput(`Create${e}Input`, false) + recInput(`Update${e}Input`, true);
  out[path.join(rec.dir, `${kebab(e)}.input.ts`)] = input;

  out[path.join(rec.dir, `${kebab(e)}.service.ts`)] = `import { Injectable } from '@nestjs/common';\nimport { InjectRepository } from '@nestjs/typeorm';\nimport { Repository } from 'typeorm';\nimport { PaginatedCrudService } from '${relImport(rec.dir, 'common/types/paginated-crud.service')}';\nimport { PaginateDTO } from '${relImport(rec.dir, 'common/dto/paginate.dto')}';\nimport { ${e} } from './${kebab(e)}.entity';\n\n@Injectable()\nexport class ${e}Service extends PaginatedCrudService<${e}> {\n  constructor(@InjectRepository(${e}) repo: Repository<${e}>) {\n    super(repo, '${camelE}');\n  }\n\n  async findPaginated(dto?: PaginateDTO) {\n    return this.findAllPagination(dto);\n  }\n}\n`;

  let resolver = `import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';\nimport { ${e} } from './${kebab(e)}.entity';\nimport { ${e}Service } from './${kebab(e)}.service';\nimport { Create${e}Input, Update${e}Input } from './${kebab(e)}.input';\nimport { PaginateDTO } from '${relImport(rec.dir, 'common/dto/paginate.dto')}';\n\n@ObjectType('${e}Page')\nexport class ${e}Page {\n  @Field(() => Int)\n  count: number;\n\n  @Field(() => [${e}], { nullable: 'items' })\n  items: ${e}[];\n}\n\n@Resolver(() => ${e})\nexport class ${e}Resolver {\n  constructor(private readonly service: ${e}Service) {}\n\n  @Query(() => ${e}Page, { name: '${rec.root}' })\n  async ${rec.root}(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {\n    return this.service.findPaginated(paginationDto);\n  }\n\n  @Mutation(() => ${e}, { name: '${rec.create}' })\n  async ${rec.create}(@Args('input') input: Create${e}Input) {\n    return this.service.create(input);\n  }\n\n  @Mutation(() => ${e}, { name: '${rec.update}' })\n  async ${rec.update}(@Args('input') input: Update${e}Input) {\n    return this.service.update(input);\n  }\n`;
  resolver += rec.remove.type === 'ids'
    ? `\n  @Mutation(() => Boolean, { name: '${rec.remove.root}' })\n  async ${rec.remove.root}(@Args('id', { type: () => [ID] }) id: ${idTs}[]) {\n    return this.service.remove(id);\n  }\n`
    : `\n  @Mutation(() => Boolean, { name: '${rec.remove.root}' })\n  async ${rec.remove.root}(@Args('id', { type: () => ID }) id: ${idTs}) {\n    return this.service.remove([id]);\n  }\n`;
  resolver += `}\n`;
  out[path.join(rec.dir, `${kebab(e)}.resolver.ts`)] = resolver;

  out[path.join(rec.dir, `${kebab(e)}.module.ts`)] = `import { Module } from '@nestjs/common';\nimport { TypeOrmModule } from '@nestjs/typeorm';\nimport { ${e} } from './${kebab(e)}.entity';\nimport { ${e}Service } from './${kebab(e)}.service';\nimport { ${e}Resolver } from './${kebab(e)}.resolver';\n\n@Module({\n  imports: [TypeOrmModule.forFeature([${e}])],\n  providers: [${e}Service, ${e}Resolver],\n  exports: [${e}Service],\n})\nexport class ${e}Module {}\n`;

  return { mod: rec, out };
}

// ---------- main ----------
const results = [];
for (const mod of MODULES) results.push(genModule(mod));
for (const rec of RECORDS) results.push(genRecord(rec));

let written = 0;
for (const { out } of results) {
  for (const [rel, content] of Object.entries(out)) {
    const abs = path.join(BASE, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content);
    written++;
  }
}
console.log(`Generados ${written} archivos para ${results.length} módulos`);

const moduleNames = results.map(({ mod }) => ({ name: `${mod.entity}Module`, path: `modules/${mod.dir}/${kebab(mod.entity)}.module` }));
fs.writeFileSync(path.join(__dirname, 'generated-modules.json'), JSON.stringify(moduleNames, null, 1));
console.log('generated-modules.json actualizado');
