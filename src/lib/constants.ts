import { Environment, Project, ProjectVersion, CapiDefinition } from './types';

const createVersion = (name: string, env: Environment, isDefault = false): ProjectVersion => ({
  id: `ver-${Math.random().toString(36).substr(2, 9)}`,
  name,
  environment: env,
  isDefault
});

const createCapi = (name: string): CapiDefinition => ({
  id: `capi-${Math.random().toString(36).substr(2, 9)}`,
  name
});

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Payment Gateway Integration',
    versions: [
      createVersion('no version', Environment.TEST, true),
      createVersion('v1.0.1', Environment.LIVE),
      createVersion('v1.2-beta', Environment.ACCEPTANCE),
    ],
    capis: [createCapi('ProcessPayment'), createCapi('RefundTransaction'), createCapi('GetTransactionStatus')]
  },
  {
    id: 'p2',
    name: 'Customer Onboarding Flow',
    versions: [
      createVersion('no version', Environment.TEST, true),
      createVersion('v2.0', Environment.TEST),
      createVersion('v2.1', Environment.LIVE),
    ],
    capis: [createCapi('CreateCustomer'), createCapi('ValidateKYC'), createCapi('SendWelcomeEmail'), createCapi('AssignAccount')]
  },
  {
    id: 'p3',
    name: 'Inventory Sync Service',
    versions: [
      createVersion('no version', Environment.TEST, true),
    ],
    capis: [createCapi('SyncStock'), createCapi('CheckAvailability')]
  },
  {
    id: 'p4',
    name: 'Legacy Migration Tool',
    versions: [
      createVersion('no version', Environment.TEST, true),
    ],
    capis: [createCapi('MigrateUser'), createCapi('ProcessPayment')]
  }
];

export const I18N_RESOURCES = {
  en: {
    translation: {
      appTitle: 'Subscription Manager',
      mainParams: 'Main Parameters',
      subType: 'Subscription Type',
      execMode: 'Subscription Mode',
      status: 'Status',
      capiConfig: 'CAPI Configuration',
      selectCapiBtn: 'Select CAPI',
      selectedCapi: 'Selected Composite API',
      modalTitle: 'Select Composite API',
      searchPlaceholder: 'Search CAPI by name...',
      tableHeaderProject: 'Project Name',
      tableHeaderVersion: 'Version',
      tableHeaderMode: 'Mode',
      tableHeaderCapi: 'Composite API',
      tableHeaderAction: 'Selection',
      selectBtn: 'Select',
      previewTitle: 'Configuration Preview',
      PROCESS_plural: 'Processes',
      CONNECTOR_plural: 'Connectors',
      DATABASE_plural: 'Databases',
      noSelection: 'No CAPI selected yet.',
      close: 'Close',
      active: 'Active',
      inactive: 'Inactive',
      noVersion: 'no version',
      project: 'Project',
      version: 'Version',
      env: 'Env',
      lbl_capi_execution: 'CAPI Execution',
      lbl_trigger: 'Trigger Source',
      lbl_status_check: 'Status Check',
      lbl_description: 'Description',
      txt_capi_context: 'Running {{capiName}} in {{capiMode}} mode (via Project: {{projectName}}).',
      txt_trigger_context: 'Listening to {{subType}} in {{execMode}} Subscription Mode.',
      txt_status_active: 'Subscription is ACTIVE. Actions will execute.',
      txt_status_inactive: 'Subscription is INACTIVE. Actions will NOT execute.',
      saveBtn: 'Save Selection',
      cancelBtn: 'Cancel',
      previewEmptyTitle: 'Link Action to Event',
      previewEmptyDesc: 'The Subscription Event acts as a trigger (e.g., success or failure). You must select a Composite API to define the specific Action (Business Logic) that will execute when this trigger occurs.',
      selectCapiPrompt: 'Waiting for selection...',
      goToProject: 'Go to project',
      tooltip_single_version_restriction: 'Only the default Test environment is available. To execute in Live or Acceptance modes, please create a new version in the Project settings.',
      desc_title: 'Event Listener Summary',
      desc_intro: 'This configuration establishes a listener for {{type}} events generated within the {{mode}} environment.',
      desc_intro_all: 'This configuration establishes a listener for {{type}} events generated across ALL environments (TEST, LIVE, and ACCEPTANCE).',
      desc_active_outcome: 'When an event occurs, the system will TRIGGER the configured Composite API.',
      desc_inactive_outcome: 'The subscription is currently PAUSED. Events will be ignored and no actions will be taken.'
    }
  },
  es: {
    translation: {
      appTitle: 'Gestor de Suscripciones',
      mainParams: 'Parámetros Principales',
      subType: 'Tipo de Suscripción',
      execMode: 'Modo de Suscripción',
      status: 'Estado',
      capiConfig: 'Configuración CAPI',
      selectCapiBtn: 'Seleccionar CAPI',
      selectedCapi: 'API Compuesta Seleccionada',
      modalTitle: 'Seleccionar API Compuesta',
      searchPlaceholder: 'Buscar CAPI por nombre...',
      tableHeaderProject: 'Nombre del Proyecto',
      tableHeaderVersion: 'Versión',
      tableHeaderMode: 'Modo',
      tableHeaderCapi: 'API Compuesta',
      tableHeaderAction: 'Selección',
      selectBtn: 'Seleccionar',
      previewTitle: 'Previsualización de Configuración',
      PROCESS_plural: 'Procesos',
      CONNECTOR_plural: 'Conectores',
      DATABASE_plural: 'Bases de Datos',
      noSelection: 'Ninguna CAPI seleccionada.',
      close: 'Cerrar',
      active: 'Activo',
      inactive: 'Inactivo',
      noVersion: 'sin versión',
      project: 'Proyecto',
      version: 'Versión',
      env: 'Ambiente',
      lbl_capi_execution: 'Ejecución CAPI',
      lbl_trigger: 'Fuente de Disparo',
      lbl_status_check: 'Verificación de Estado',
      lbl_description: 'Descripción',
      txt_capi_context: 'Ejecutando {{capiName}} en modo {{capiMode}} (vía Proyecto: {{projectName}}).',
      txt_trigger_context: 'Escuchando {{subType}} en Modo de Suscripción {{execMode}}.',
      txt_status_active: 'Suscripción ACTIVA. Las acciones se ejecutarán.',
      txt_status_inactive: 'Suscripción INACTIVA. Las acciones NO se ejecutarán.',
      saveBtn: 'Guardar Selección',
      cancelBtn: 'Cancelar',
      previewEmptyTitle: 'Vincular Acción al Evento',
      previewEmptyDesc: 'El Evento de Suscripción actúa como disparador (ej. éxito o fallo). Debe seleccionar una API Compuesta para definir la Acción específica (Lógica de Negocio) que se ejecutará cuando ocurra este disparador.',
      selectCapiPrompt: 'Esperando selección...',
      goToProject: 'Ir al proyecto',
      tooltip_single_version_restriction: 'Solo el ambiente de Prueba predeterminado está disponible. Para ejecutar en modos Live o Acceptance, cree una nueva versión en la configuración del Proyecto.',
      desc_title: 'Resumen del Listener',
      desc_intro: 'Esta configuración establece un "listener" para eventos de {{type}} generados dentro del ambiente {{mode}}.',
      desc_intro_all: 'Esta configuración establece un "listener" para eventos de {{type}} generados en TODOS los ambientes (TEST, LIVE y ACCEPTANCE).',
      desc_active_outcome: 'Cuando ocurra un evento, el sistema DISPARARÁ la API Compuesta configurada.',
      desc_inactive_outcome: 'La suscripción está PAUSADA actualmente. Los eventos serán ignorados y no se tomarán acciones.'
    }
  }
};
