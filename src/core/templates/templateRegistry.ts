import { generateUUID } from '../state/projectStore';
import type { BaseNode, UUID } from '../dom/types';

export function getTemplateSubtree(templateName: string): { rootId: UUID, nodes: Record<UUID, BaseNode> } | null {
  if (templateName === 'Login Form') {
    return createLoginForm();
  }
  if (templateName === 'Settings Dialog') {
    return createSettingsDialog();
  }
  return null;
}

function createLoginForm(): { rootId: UUID, nodes: Record<UUID, BaseNode> } {
  const rootId = generateUUID();
  const labelUser = generateUUID();
  const inputUser = generateUUID();
  const labelPass = generateUUID();
  const inputPass = generateUUID();
  const btnLogin = generateUUID();
  const btnCancel = generateUUID();

  const nodes: Record<UUID, BaseNode> = {};

  nodes[rootId] = {
    uuid: rootId,
    name: 'LoginWindow',
    type: 'Window',
    parentId: null,
    children: [labelUser, inputUser, labelPass, inputPass, btnLogin, btnCancel],
    layout: { x: 0, y: 0, width: 40, height: 12 },
    style: { bgColor: '#1e1e2e', fgColor: '#cdd6f4', border: 'Double' },
    properties: { title: 'Login' },
    events: {},
    state: 'Normal',
    visible: true,
    version: 1
  };

  nodes[labelUser] = {
    uuid: labelUser,
    name: 'LabelUsername',
    type: 'Label',
    parentId: rootId,
    children: [],
    layout: { x: 2, y: 2, width: 10, height: 1 },
    style: { bgColor: 'transparent', fgColor: '#bac2de', border: 'None' },
    properties: { text: 'Username:' },
    events: {},
    state: 'Normal',
    visible: true,
    version: 1
  };

  nodes[inputUser] = {
    uuid: inputUser,
    name: 'InputUsername',
    type: 'Input',
    parentId: rootId,
    children: [],
    layout: { x: 13, y: 2, width: 20, height: 3 },
    style: { bgColor: '#313244', fgColor: '#cdd6f4', border: 'Single' },
    properties: { placeholder: 'Enter username' },
    events: {},
    state: 'Normal',
    visible: true,
    version: 1
  };

  nodes[labelPass] = {
    uuid: labelPass,
    name: 'LabelPassword',
    type: 'Label',
    parentId: rootId,
    children: [],
    layout: { x: 2, y: 6, width: 10, height: 1 },
    style: { bgColor: 'transparent', fgColor: '#bac2de', border: 'None' },
    properties: { text: 'Password:' },
    events: {},
    state: 'Normal',
    visible: true,
    version: 1
  };

  nodes[inputPass] = {
    uuid: inputPass,
    name: 'InputPassword',
    type: 'Input',
    parentId: rootId,
    children: [],
    layout: { x: 13, y: 6, width: 20, height: 3 },
    style: { bgColor: '#313244', fgColor: '#cdd6f4', border: 'Single' },
    properties: { placeholder: 'Enter password', isPassword: true },
    events: {},
    state: 'Normal',
    visible: true,
    version: 1
  };

  nodes[btnLogin] = {
    uuid: btnLogin,
    name: 'BtnLogin',
    type: 'Button',
    parentId: rootId,
    children: [],
    layout: { x: 13, y: 10, width: 10, height: 1 },
    style: { bgColor: '#89b4fa', fgColor: '#11111b', border: 'None' },
    properties: { text: 'Login' },
    events: {},
    state: 'Normal',
    visible: true,
    version: 1
  };

  nodes[btnCancel] = {
    uuid: btnCancel,
    name: 'BtnCancel',
    type: 'Button',
    parentId: rootId,
    children: [],
    layout: { x: 25, y: 10, width: 8, height: 1 },
    style: { bgColor: '#f38ba8', fgColor: '#11111b', border: 'None' },
    properties: { text: 'Cancel' },
    events: {},
    state: 'Normal',
    visible: true,
    version: 1
  };

  return { rootId, nodes };
}

function createSettingsDialog(): { rootId: UUID, nodes: Record<UUID, BaseNode> } {
  const rootId = generateUUID();
  const label1 = generateUUID();
  const check1 = generateUUID();
  const label2 = generateUUID();
  const check2 = generateUUID();
  const btnSave = generateUUID();

  const nodes: Record<UUID, BaseNode> = {};

  nodes[rootId] = {
    uuid: rootId,
    name: 'SettingsDialog',
    type: 'Window',
    parentId: null,
    children: [label1, check1, label2, check2, btnSave],
    layout: { x: 0, y: 0, width: 35, height: 10 },
    style: { bgColor: '#1e1e2e', fgColor: '#cdd6f4', border: 'Double' },
    properties: { title: 'Preferences' },
    events: {},
    state: 'Normal',
    visible: true,
    version: 1
  };

  nodes[label1] = {
    uuid: label1,
    name: 'LabelDarkMode',
    type: 'Label',
    parentId: rootId,
    children: [],
    layout: { x: 6, y: 2, width: 15, height: 1 },
    style: { bgColor: 'transparent', fgColor: '#bac2de', border: 'None' },
    properties: { text: 'Dark Mode' },
    events: {},
    state: 'Normal',
    visible: true,
    version: 1
  };

  nodes[check1] = {
    uuid: check1,
    name: 'CheckDarkMode',
    type: 'Checkbox',
    parentId: rootId,
    children: [],
    layout: { x: 2, y: 2, width: 3, height: 1 },
    style: { bgColor: 'transparent', fgColor: '#a6e3a1', border: 'None' },
    properties: { checked: true },
    events: {},
    state: 'Normal',
    visible: true,
    version: 1
  };

  nodes[label2] = {
    uuid: label2,
    name: 'LabelNotifications',
    type: 'Label',
    parentId: rootId,
    children: [],
    layout: { x: 6, y: 4, width: 15, height: 1 },
    style: { bgColor: 'transparent', fgColor: '#bac2de', border: 'None' },
    properties: { text: 'Notifications' },
    events: {},
    state: 'Normal',
    visible: true,
    version: 1
  };

  nodes[check2] = {
    uuid: check2,
    name: 'CheckNotifications',
    type: 'Checkbox',
    parentId: rootId,
    children: [],
    layout: { x: 2, y: 4, width: 3, height: 1 },
    style: { bgColor: 'transparent', fgColor: '#f38ba8', border: 'None' },
    properties: { checked: false },
    events: {},
    state: 'Normal',
    visible: true,
    version: 1
  };

  nodes[btnSave] = {
    uuid: btnSave,
    name: 'BtnSaveSettings',
    type: 'Button',
    parentId: rootId,
    children: [],
    layout: { x: 12, y: 7, width: 10, height: 1 },
    style: { bgColor: '#a6e3a1', fgColor: '#11111b', border: 'None' },
    properties: { text: 'Save' },
    events: {},
    state: 'Normal',
    visible: true,
    version: 1
  };

  return { rootId, nodes };
}
