/**
 * Blocos reutilizáveis para telas de CRUD.
 * Veja src/Components/FormaPagamento como referência de uso.
 */
export { CrudFormModal, CrudDetailsModal, CrudDeleteModal } from './CrudModals.js';
export { useRecord, useCrudSubmit, useCrudList, useCrudFilters, useOptionsList, periodToApi } from './hooks.js';
export { default as CrudPage } from './CrudPage.js';
export { default as CrudList } from './CrudList.js';
export { default as FormField } from './FormField.js';
export { default as LookupField } from './LookupField.js';
export { default as DetailsList } from './DetailsList.js';
export { default as StatusBadge } from './StatusBadge.js';
export { default as MobileSearch } from './MobileSearch.js';
export { default as estilosCrud } from './Crud.module.css';
