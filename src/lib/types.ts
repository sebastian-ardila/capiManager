export enum Environment {
  TEST = 'TEST',
  LIVE = 'LIVE',
  ACCEPTANCE = 'ACCEPTANCE',
  ALL = 'ALL'
}

export enum SubscriptionType {
  PROCESS = 'PROCESS',
  CONNECTOR = 'CONNECTOR',
  DATABASE = 'DATABASE'
}

export enum SubscriptionStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE'
}

export interface CapiDefinition {
  id: string;
  name: string;
}

export interface ProjectVersion {
  id: string;
  name: string;
  environment: Environment;
  isDefault: boolean;
}

export interface Project {
  id: string;
  name: string;
  versions: ProjectVersion[];
  capis: CapiDefinition[];
}

export interface RowState {
  projectId: string;
  selectedVersionId: string;
  selectedCapiId: string;
}

export interface CapiSelection {
  projectName: string;
  versionName: string;
  capiName: string;
  capiMode: Environment;
}
