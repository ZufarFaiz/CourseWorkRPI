
import {AbstractComponent} from "../framerwork/view/abstract-component.js";
import TemplateModalComponent from "./template-modal-component.js";

function createTicketItemTemplate(ticket) {
    const statusClass = `status-${ticket.status}`;
    const priorityClass = `priority-${ticket.priority}`;

    return `<div class="ticket-item">
    <div class="ticket-header">
      <span class="ticket-id">${ticket.id}</span>
      <span class="status-badge ${statusClass}">${getStatusText(ticket.status)}</span>
    </div>
    <div class="ticket-title">${ticket.title}</div>
    <div class="ticket-description">${ticket.description}</div>
    <div class="ticket-meta">
      <div class="ticket-meta-row">
        <span><strong>Телефон:</strong> ${ticket.phone}</span>
        <span class="priority-badge ${priorityClass}">${getPriorityText(ticket.priority)}</span>
      </div>
      <div class="ticket-meta-row">
        <span>${ticket.createdDate} • ${ticket.author}</span>
      </div>
    </div>
    <div class="action-buttons">
      <button class="btn-success">Изменить статус</button>
      <button class="btn-warning template-btn">Исп. шаблон</button>
      <button class="btn-danger">Удалить</button>
    </div>
  </div>`;
}

function getStatusText(status) {
    const statusMap = {
        'open': 'Открыт',
        'in-progress': 'В работе',
        'closed': 'Закрыт'
    };
    return statusMap[status] || status;
}

function getPriorityText(priority) {
    const priorityMap = {
        'low': 'Низкий',
        'medium': 'Средний',
        'high': 'Высокий'
    };
    return priorityMap[priority] || priority;
}

export default class TicketItemComponent extends AbstractComponent {
    #ticket = null;
    #onDelete = null;
    #onEdit = null;
    #onApplyTemplate = null;
    #templateModal = null;

    constructor(ticket, onDelete, onEdit, onApplyTemplate) {
        super();
        this.#ticket = ticket;
        this.#onDelete = onDelete;
        this.#onEdit = onEdit;
        this.#onApplyTemplate = onApplyTemplate;
    }

    get template() {
        return createTicketItemTemplate(this.#ticket);
    }

    get element() {
        if (!this._element) {
            this._element = this.createElement(this.template);
            this.#initTemplateModal();
            this.#setEventListeners();
        }
        return this._element;
    }

    #initTemplateModal() {
        this.#templateModal = new TemplateModalComponent((template) => {
            this.#handleTemplateApply(template);
        });

        document.body.appendChild(this.#templateModal.element);
    }

    #setEventListeners() {
        const deleteButton = this._element.querySelector('.btn-danger');
        const editButton = this._element.querySelector('.btn-success');
        const templateButton = this._element.querySelector('.template-btn');

        deleteButton.addEventListener('click', () => this.#onDelete(this.#ticket.id));
        editButton.addEventListener('click', () => this.#onEdit(this.#ticket.id));
        templateButton.addEventListener('click', () => this.#templateModal.show());
    }

    #handleTemplateApply(template) {
        alert(`Ответ отправлен!\n\nШаблон: ${template.name}\nТекст: ${template.text}`);

        if (this.#onApplyTemplate) {
            this.#onApplyTemplate(this.#ticket.id, template);
        }
    }

    removeElement() {
        if (this.#templateModal && this.#templateModal.element) {
            document.body.removeChild(this.#templateModal.element);
        }
        super.removeElement();
    }
}