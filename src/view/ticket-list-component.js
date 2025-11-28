import {AbstractComponent} from "../framerwork/view/abstract-component.js";

function createTicketListTemplate() {
    return `<div class="content">
    <h2 class="section-title">Список заявок</h2>
    <div class="ticket-list" id="ticket-list"></div>
  </div>`;
}

export default class TicketListComponent extends AbstractComponent {
    get template() {
        return createTicketListTemplate();
    }

    get containerElement() {
        return this._element.querySelector('#ticket-list');
    }
}