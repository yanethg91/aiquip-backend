import { Permission } from '../permission/permission';

const _actions = {
  list: 'Listar',
  view: 'Mostrar',
  create: 'Crear',
  update: 'Actualizar',
  delete: 'Eliminar',
  print: 'Imprimir',
  approve: 'Aprobar',
  deny: 'Denegar',
};

export const PERMISSIONS: Permission[] = [
  /****************************************************************
   *                          Brand
   ***************************************************************/
  {
    name: 'brand_list',
    humanName: 'Listar marca',
  },
  {
    name: 'brand_create',
    humanName: 'Crear marca',
  },
  {
    name: 'brand_update',
    humanName: 'Actualizar marca',
  },
  {
    name: 'brand_delete',
    humanName: 'Eliminar marca',
  },
  /****************************************************************
   *                          Country
   ***************************************************************/
  {
    name: 'country_list',
    humanName: 'Listar países',
  },
  {
    name: 'country_name',
    humanName: 'Mostrar país por su nombre',
  },
  /****************************************************************
   *                          Current Situation
   ***************************************************************/
  {
    name: 'current_situation_list',
    humanName: 'Listar situaciones actuales',
  },
  {
    name: 'current_situation_create',
    humanName: 'Crear situación actual',
  },
  {
    name: 'current_situation_update',
    humanName: 'Actualizar situación actual',
  },
  {
    name: 'current_situation_delete',
    humanName: 'Eliminar situación actual',
  },
  /****************************************************************
   *                          Current Situation Temp
   ***************************************************************/
  {
    name: 'current_situation_temp_list',
    humanName: 'Listar situaciones actuales temporales',
  },
  {
    name: 'current_situation_temp_create',
    humanName: 'Crear situación actual temporal',
  },
  {
    name: 'current_situation_temp_update',
    humanName: 'Actualizar situación actual temporal',
  },
  {
    name: 'current_situation_temp_delete',
    humanName: 'Eliminar situación actual temporal',
  },
  /****************************************************************
   *                          Depreciation
   ***************************************************************/
  {
    name: 'depreciation_list',
    humanName: 'Listar depreciaciones',
  },
  {
    name: 'depreciation_create',
    humanName: 'Crear depreciación',
  },
  {
    name: 'depreciation_update',
    humanName: 'Actualizar depreciación',
  },
  {
    name: 'depreciation_delete',
    humanName: 'Eliminar depreciación',
  },
  /****************************************************************
   *                          Downgrade component
   ***************************************************************/
  {
    name: 'downgrade_component_list',
    humanName: 'Listar componentes de baja',
  },
  {
    name: 'downgrade_component_create',
    humanName: 'Crear componente de baja',
  },
  {
    name: 'downgrade_component_update',
    humanName: 'Actualizar componente de baja',
  },
  {
    name: 'downgrade_component_delete',
    humanName: 'Eliminar componente de baja',
  },
  /****************************************************************
   *                          Downgrade Component State
   ***************************************************************/
  {
    name: 'downgrade_component_state_list',
    humanName: 'Listar estados de componentes de baja',
  },
  {
    name: 'downgrade_component_state_create',
    humanName: 'Crear estado de componente de baja',
  },
  {
    name: 'downgrade_component_state_update',
    humanName: 'Actualizar estado de componente de baja',
  },
  {
    name: 'downgrade_component_state_delete',
    humanName: 'Eliminar estado de componente de baja',
  },
  /****************************************************************
   *                          Email
   ***************************************************************/
  {
    name: 'email_list',
    humanName: 'Listar correos electrónicos',
  },
  {
    name: 'email_create',
    humanName: 'Crear correo electrónico',
  },
  {
    name: 'email_update',
    humanName: 'Actualizar correo electrónico',
  },
  {
    name: 'email_delete',
    humanName: 'Eliminar correo electrónico',
  },
  /****************************************************************
   *                          Engine Type
   ***************************************************************/
  {
    name: 'engine_type_list',
    humanName: 'Listar tipos de motor',
  },
  {
    name: 'engine_type_create',
    humanName: 'Crear tipo de motor',
  },
  {
    name: 'engine_type_update',
    humanName: 'Actualizar tipo de motor',
  },
  {
    name: 'engine_type_delete',
    humanName: 'Eliminar tipo de motor',
  },
  /****************************************************************
   *                          Equipment
   ***************************************************************/
  {
    name: 'equipment_list',
    humanName: 'Listar equipo',
  },
  {
    name: 'equipment_one',
    humanName: 'Buscar equipo',
  },
  {
    name: 'equipment_create',
    humanName: 'Crear equipo',
  },
  {
    name: 'equipment_update',
    humanName: 'Actualizar equipo',
  },
  {
    name: 'equipment_delete',
    humanName: 'Eliminar equipo',
  },
  /****************************************************************
   *                          Equipment Classifier
   ***************************************************************/
  {
    name: 'equipment_classifier_list',
    humanName: 'Listar clasificadores de equipo',
  },
  {
    name: 'equipment_classifier_one',
    humanName: 'Mostrar clasificador de equipo',
  },
  {
    name: 'equipment_classifier_create',
    humanName: 'Crear clasificador de equipo',
  },
  {
    name: 'equipment_classifier_update',
    humanName: 'Actualizar clasificador de equipo',
  },
  {
    name: 'equipment_classifier_delete',
    humanName: 'Eliminar clasificador de equipo',
  },
  /****************************************************************
   *                          Equipment Group
   ***************************************************************/
  {
    name: 'equipment_group_list',
    humanName: 'Listar grupos de equipo',
  },
  {
    name: 'equipment_group_create',
    humanName: 'Crear grupo de equipo',
  },
  {
    name: 'equipment_group_update',
    humanName: 'Actualizar grupo de equipo',
  },
  {
    name: 'equipment_group_delete',
    humanName: 'Eliminar grupo de equipo',
  },
  /****************************************************************
   *                          Equipment Type
   ***************************************************************/
  {
    name: 'equipment_type_list',
    humanName: 'Listar tipos de equipo',
  },
  {
    name: 'equipment_type_code_name',
    humanName: 'Mostrar tipo de equipo',
  },
  {
    name: 'equipment_type_create',
    humanName: 'Crear tipo de equipo',
  },
  {
    name: 'equipment_type_update',
    humanName: 'Actualizar tipo de equipo',
  },
  {
    name: 'equipment_type_delete',
    humanName: 'Eliminar tipo de equipo',
  },
  /****************************************************************
   *                          Favorite
   ***************************************************************/
  {
    name: 'favorite_list',
    humanName: 'Listar favoritos',
  },
  {
    name: 'favorite_create',
    humanName: 'Crear favorito',
  },
  {
    name: 'favorite_update',
    humanName: 'Actualizar favorito',
  },
  {
    name: 'favorite_delete',
    humanName: 'Eliminar favorito',
  },
  /****************************************************************
   *                          Fuel Type
   ***************************************************************/
  {
    name: 'fuel_type_list',
    humanName: 'Listar tipos de combustible',
  },
  {
    name: 'fuel_type_one',
    humanName: 'Mostrar tipo de combustible',
  },
  {
    name: 'fuel_type_create',
    humanName: 'Crear tipo de combustible',
  },
  {
    name: 'fuel_type_update',
    humanName: 'Actualizar tipo de combustible',
  },
  {
    name: 'fuel_type_delete',
    humanName: 'Eliminar tipo de combustible',
  },
  /****************************************************************
   *                          Legal Person
   ***************************************************************/
  {
    name: 'legal_person_list',
    humanName: 'Listar personas legales',
  },
  {
    name: 'legal_person_except_nation',
    humanName: 'Listar personas legales excepto Nación',
  },
  {
    name: 'legal_person_transfer_technical_downgrades',
    humanName:
      'Listar traslados y bajas técnicas de una persona legal y sus hijos',
  },
  {
    name: 'legal_person_one',
    humanName: 'Buscar persona legal',
  },
  {
    name: 'legal_person_branch',
    humanName: 'Listar rama de personas legales',
  },
  {
    name: 'legal_person_parent',
    humanName: 'Obtener padre de persona legal',
  },
  {
    name: 'legal_person_full_childrens',
    humanName: 'Listar todos los hijos de persona legal',
  },
  {
    name: 'legal_person_childrens',
    humanName: 'Listar hijos directos de persona legal',
  },
  {
    name: 'legal_person_nation_childrens',
    humanName: 'Listar hijos directos de Nación',
  },
  {
    name: 'legal_person_delete',
    humanName: 'Eliminar persona legal',
  },
  /****************************************************************
   *                          Legal Person Registry
   ***************************************************************/
  {
    name: 'legal_person_registry_list',
    humanName: 'Listar registros de personas legales',
  },
  {
    name: 'legal_person_registry_create',
    humanName: 'Crear registro de persona legal',
  },
  {
    name: 'legal_person_registry_update',
    humanName: 'Actualizar registro de persona legal',
  },
  {
    name: 'legal_person_registry_delete',
    humanName: 'Eliminar registro de persona legal',
  },
  /****************************************************************
   *                          Legal Person Type
   ***************************************************************/
  {
    name: 'legal_person_type_list',
    humanName: 'Listar tipos de personas legales',
  },
  {
    name: 'legal_person_type_create',
    humanName: 'Crear tipo de persona legal',
  },
  {
    name: 'legal_person_type_update',
    humanName: 'Actualizar tipo de persona legal',
  },
  {
    name: 'legal_person_type_delete',
    humanName: 'Eliminar tipo de persona legal',
  },
  /****************************************************************
   *                          Machinery Type
   ***************************************************************/
  {
    name: 'machinery_type_list',
    humanName: 'Listar tipos de maquinaria',
  },
  {
    name: 'machinery_type_create',
    humanName: 'Crear tipo de maquinaria',
  },
  {
    name: 'machinery_type_update',
    humanName: 'Actualizar tipo de maquinaria',
  },
  {
    name: 'machinery_type_delete',
    humanName: 'Eliminar tipo de maquinaria',
  },
  /****************************************************************
   *                          Model
   ***************************************************************/
  {
    name: 'model_list',
    humanName: 'Listar modelos',
  },
  {
    name: 'model_code',
    humanName: 'Mostrar código de modelo',
  },
  {
    name: 'model_by_brand',
    humanName: 'Mostrar modelos por marca',
  },
  {
    name: 'model_create',
    humanName: 'Crear modelo',
  },
  {
    name: 'model_update',
    humanName: 'Actualizar modelo',
  },
  {
    name: 'model_delete',
    humanName: 'Eliminar modelo',
  },
  /****************************************************************
   *                          Model 126254
   ***************************************************************/
  {
    name: 'model_125254_list',
    humanName: 'Listar modelos 126254',
  },
  {
    name: 'model_125254_one',
    humanName: 'Mostrar modelo 126254',
  },
  {
    name: 'model_125254_create',
    humanName: 'Crear modelo 126254',
  },
  {
    name: 'model_125254_update',
    humanName: 'Actualizar modelo 126254',
  },
  {
    name: 'model_125254_delete',
    humanName: 'Eliminar modelo 126254',
  },
  /****************************************************************
   *                          Municipality
   ***************************************************************/
  {
    name: 'municipality_list',
    humanName: 'Listar municipios',
  },
  {
    name: 'municipality_one',
    humanName: 'Mostrar municipio',
  },
  {
    name: 'municipality_create',
    humanName: 'Crear municipio',
  },
  {
    name: 'municipality_update',
    humanName: 'Actualizar municipio',
  },
  {
    name: 'municipality_delete',
    humanName: 'Eliminar municipio',
  },
  /****************************************************************
   *                          Operation
   ***************************************************************/
  {
    name: 'operation_list',
    humanName: 'Listar operaciones',
  },
  {
    name: 'operation_view',
    humanName: 'Mostrar operación',
  },
  {
    name: 'operation_create',
    humanName: 'Crear operación',
  },
  {
    name: 'operation_update',
    humanName: 'Actualizar operación',
  },
  {
    name: 'operation_delete',
    humanName: 'Eliminar operación',
  },
  /****************************************************************
   *                          Person Position
   ***************************************************************/
  {
    name: 'person_position_list',
    humanName: 'Listar personas y cargos',
  },
  {
    name: 'person_position_descendants',
    humanName: 'Listar descendientes de personas y cargos',
  },
  {
    name: 'person_position_create',
    humanName: 'Crear persona y cargo',
  },
  {
    name: 'person_position_update',
    humanName: 'Actualizar persona y cargo',
  },
  {
    name: 'person_position_delete',
    humanName: 'Eliminar persona y cargo',
  },
  /****************************************************************
   *                          Phone Number
   ***************************************************************/
  {
    name: 'phone_number_create',
    humanName: 'Crear persona y cargo',
  },
  /****************************************************************
   *                          Province
   ***************************************************************/
  {
    name: 'province_list',
    humanName: 'Listar provincias',
  },
  {
    name: 'province_one',
    humanName: 'Mostrar provincia',
  },
  /****************************************************************
   *                          Request for Technical Downgrades
   ***************************************************************/
  {
    name: 'request_for_technical_downgrade_list',
    humanName: 'Listar solicitudes de baja técnica',
  },
  {
    name: 'request_for_technical_downgrade_approve',
    humanName: 'Aprobar solicitud de baja técnica',
  },
  {
    name: 'request_for_technical_downgrade_deny',
    humanName: 'Denegar solicitud de baja técnica',
  },
  {
    name: 'request_for_technical_downgrade_create',
    humanName: 'Crear solicitud de baja técnica',
  },
  {
    name: 'request_for_technical_downgrade_delete',
    humanName: 'Eliminar solicitud de baja técnica',
  },
  /****************************************************************
   *                          Request for Tranfer Downgrades
   ***************************************************************/
  {
    name: 'request_for_transfer_downgrade_list',
    humanName: 'Listar solicitudes de traslado',
  },
  {
    name: 'request_for_transfer_downgrade_approve',
    humanName: 'Aprobar solicitud de traslado',
  },
  {
    name: 'request_for_transfer_downgrade_by_tech_low_name',
    humanName: 'Mostrar solicitud de traslado por nombre de tipo de baja',
  },
  {
    name: 'request_for_transfer_downgrade_by_state',
    humanName: 'Mostrar solicitud de traslado por estado',
  },
  {
    name: 'request_for_transfer_downgrade_deny',
    humanName: 'Denegar solicitud de traslado',
  },
  {
    name: 'request_for_transfer_downgrade_create',
    humanName: 'Crear solicitud de traslado',
  },
  {
    name: 'request_for_transfer_downgrade_delete',
    humanName: 'Eliminar solicitud de traslado',
  },
  /****************************************************************
   *                          Structure
   ***************************************************************/
  {
    name: 'structure_list',
    humanName: 'Listar estructuras',
  },
  {
    name: 'structure_list_with_deleted',
    humanName: 'Listar estructuras activas y eliminadas',
  },
  {
    name: 'structure_create',
    humanName: 'Crear estructura',
  },
  {
    name: 'structure_one',
    humanName: 'Mostrar estructura',
  },
  {
    name: 'structure_one_with_deleted',
    humanName: 'Mostrar estructura',
  },
  /****************************************************************
   *                          Tech Low Type
   ***************************************************************/
  {
    name: 'tech_low_type_list',
    humanName: 'Listar tipos de baja técnica',
  },
  {
    name: 'tech_low_type_one',
    humanName: 'Mostrar tipo de baja técnica',
  },
  {
    name: 'tech_low_type_create',
    humanName: 'Crear tipo de baja técnica',
  },
  {
    name: 'tech_low_type_update',
    humanName: 'Actualizar tipo de baja técnica',
  },
  {
    name: 'tech_low_type_delete',
    humanName: 'Eliminar tipo de baja técnica',
  },
  /****************************************************************
   *                          Technical State
   ***************************************************************/
  {
    name: 'technical_state_list',
    humanName: 'Listar estados técnicos',
  },
  {
    name: 'technical_state_create',
    humanName: 'Crear estado técnico',
  },
  {
    name: 'technical_state_update',
    humanName: 'Actualizar estado técnico',
  },
  {
    name: 'technical_state_delete',
    humanName: 'Eliminar estado técnico',
  },
  /****************************************************************
   *                          UOM
   ***************************************************************/
  {
    name: 'uom_list',
    humanName: 'Listar unidades de medidas',
  },
  {
    name: 'uom_one',
    humanName: 'Mostrar unidad de medida',
  },
  {
    name: 'uom_convert',
    humanName: 'Convertir unidad de medida',
  },
  /****************************************************************
   *                          UOM System
   ***************************************************************/
  {
    name: 'uom_system_list',
    humanName: 'Listar sistemas de unidad de medida',
  },
  {
    name: 'uom_system_one',
    humanName: 'Mostrar sistema de unidad de medida',
  },
  /****************************************************************
   *                          UOM Type
   ***************************************************************/
  {
    name: 'uom_type_list',
    humanName: 'Listar tipos de unidad de medida',
  },
  {
    name: 'uom_type_one',
    humanName: 'Mostrar tipo de unidad de medida',
  },
  /****************************************************************
   *                          Workflow Status
   ***************************************************************/
  {
    name: 'workflow_status_list',
    humanName: 'Listar estados de flujo de trabajo',
  },
  {
    name: 'workflow_status_one',
    humanName: 'Mostrar estado de flujo de trabajo',
  },
  {
    name: 'workflow_status_create',
    humanName: 'Crear estado de flujo de trabajo',
  },
  {
    name: 'workflow_status_update',
    humanName: 'Actualizar estado de flujo de trabajo',
  },
  {
    name: 'workflow_status_delete',
    humanName: 'Eliminar estado de flujo de trabajo',
  },
  /****************************************************************
   *                          Workflow Status Transition
   ***************************************************************/
  {
    name: 'workflow_status_transition_list',
    humanName: 'Listar transiciones de estado de flujo de trabajo',
  },
  {
    name: 'workflow_status_transition_one',
    humanName: 'Mostrar transición de estado de flujo de trabajo',
  },
  {
    name: 'workflow_status_transition_create',
    humanName: 'Crear transición de estado de flujo de trabajo',
  },
  {
    name: 'workflow_status_transition_update',
    humanName: 'Actualizar transición de estado de flujo de trabajo',
  },
  {
    name: 'workflow_status_transition_delete',
    humanName: 'Eliminar transición de estado de flujo de trabajo',
  },
  /****************************************************************
   *                          Coefficient
   ***************************************************************/
  { name: 'coefficient_list', humanName: 'Listar coeficientes' },
  { name: 'coefficient_one', humanName: 'Mostrar coeficiente' },
  { name: 'coefficient_create', humanName: 'Crear coeficiente' },
  { name: 'coefficient_update', humanName: 'Actualizar coeficiente' },
  { name: 'coefficient_delete', humanName: 'Eliminar coeficiente' },
  /****************************************************************
   *                          Grease
   ***************************************************************/
  { name: 'grease_list', humanName: 'Listar grasas' },
  { name: 'grease_one', humanName: 'Mostrar grasa' },
  { name: 'grease_create', humanName: 'Crear grasa' },
  { name: 'grease_update', humanName: 'Actualizar grasa' },
  { name: 'grease_delete', humanName: 'Eliminar grasa' },
  /****************************************************************
   *                          Oil
   ***************************************************************/
  { name: 'oil_list', humanName: 'Listar aceites' },
  { name: 'oil_one', humanName: 'Mostrar aceite' },
  { name: 'oil_create', humanName: 'Crear aceite' },
  { name: 'oil_update', humanName: 'Actualizar aceite' },
  { name: 'oil_delete', humanName: 'Eliminar aceite' },
  /****************************************************************
   *                          Fuel
   ***************************************************************/
  { name: 'fuel_list', humanName: 'Listar combustibles' },
  { name: 'fuel_one', humanName: 'Mostrar combustible' },
  { name: 'fuel_create', humanName: 'Crear combustible' },
  { name: 'fuel_update', humanName: 'Actualizar combustible' },
  { name: 'fuel_delete', humanName: 'Eliminar combustible' },
  /****************************************************************
   *                          Insumo
   ***************************************************************/
  { name: 'insumo_list', humanName: 'Listar insumos' },
  { name: 'insumo_one', humanName: 'Mostrar insumos' },
  { name: 'insumo_create', humanName: 'Crear insumos' },
  { name: 'insumo_update', humanName: 'Actualizar insumos' },
  { name: 'insumo_delete', humanName: 'Eliminar insumos' },
];
