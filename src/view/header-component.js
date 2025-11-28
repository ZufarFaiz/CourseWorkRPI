import {AbstractComponent} from "../framerwork/view/abstract-component.js";

function createHeaderTemplate() {
    return `<div class="container">
    <div class="header-content">
      <h1>Трекер заявок техподдержки</h1>
      <div class="user-info">
        <div class="avatar">ЗФ</div>
        <span>Зуфар Файзетдинов</span>
      </div>
    </div>
  </div>`;
}
export default class HeaderComponent extends AbstractComponent {
    get template() {
        return createHeaderTemplate();
    }
}