import {AbstractComponent} from "../framerwork/view/abstract-component.js";

function createEditTicketModalTemplate(ticket) {
    return `<div class="modal-overlay">
        <div class="modal">
            <div class="modal-header">
                <h3>Изменение статуса заявки</h3>
                <button class="modal-close" type="button">&times;</button>
            </div>
            <div class="modal-body">
                <div class="ticket-info">
                    <p><strong>ID:</strong> ${ticket.id}</p>
                    <p><strong>Заголовок:</strong> ${ticket.title}</p>
                    <p><strong>Текущий статус:</strong> ${getStatusText(ticket.status)}</p>
                </div>
                
                <div class="form-group">
                    <label for="status-select">Новый статус:</label>
                    <select id="status-select">
                        <option value="open" ${ticket.status === 'open' ? 'selected' : ''}>Открыт</option>
                        <option value="in-progress" ${ticket.status === 'in-progress' ? 'selected' : ''}>В работе</option>
                        <option value="closed" ${ticket.status === 'closed' ? 'selected' : ''}>Закрыт</option>
                    </select>
                </div>
                
                <div class="modal-actions">
                    <button class="btn-secondary" type="button" id="cancel-edit">Отмена</button>
                    <button class="btn-success" type="button" id="save-status">Сохранить</button>
                </div>
            </div>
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

export default class EditTicketModalComponent extends AbstractComponent {
    #ticket = null;
    #onSave = null;
    #onCancel = null;


    #closeHandler = null;
    #saveHandler = null;
    #overlayHandler = null;
    #keydownHandler = null;

    constructor(ticket, onSave, onCancel) {
        super();
        this.#ticket = ticket;
        this.#onSave = onSave;
        this.#onCancel = onCancel;
    }

    get template() {
        return createEditTicketModalTemplate(this.#ticket);
    }

    get element() {
        if (!this._element) {
            this._element = this.createElement(this.template);
            this.#setEventListeners();
        }
        return this._element;
    }

    #setEventListeners() {
        const closeButton = this._element.querySelector('.modal-close');
        const cancelButton = this._element.querySelector('#cancel-edit');
        const saveButton = this._element.querySelector('#save-status');


        this.#closeHandler = () => {
            if (this.#onCancel) {
                this.#onCancel();
            }
        };

        this.#saveHandler = () => {
            const newStatus = this._element.querySelector('#status-select').value;
            const updatedTicket = {
                ...this.#ticket,
                status: newStatus
            };
            if (this.#onSave) {
                this.#onSave(updatedTicket);
            }
        };

        this.#overlayHandler = (e) => {
            if (e.target === this._element && this.#onCancel) {
                this.#onCancel();
            }
        };

        this.#keydownHandler = (e) => {
            if (e.key === 'Escape' && this.#onCancel) {
                this.#onCancel();
            }
        };


        closeButton.addEventListener('click', this.#closeHandler);
        cancelButton.addEventListener('click', this.#closeHandler);
        saveButton.addEventListener('click', this.#saveHandler);
        this._element.addEventListener('click', this.#overlayHandler);
        document.addEventListener('keydown', this.#keydownHandler);
    }

    removeElement() {
        // Удаляем все обработчики событий
        if (this._element && this.#closeHandler && this.#saveHandler && this.#overlayHandler) {
            const closeButton = this._element.querySelector('.modal-close');
            const cancelButton = this._element.querySelector('#cancel-edit');
            const saveButton = this._element.querySelector('#save-status');

            closeButton.removeEventListener('click', this.#closeHandler);
            cancelButton.removeEventListener('click', this.#closeHandler);
            saveButton.removeEventListener('click', this.#saveHandler);
            this._element.removeEventListener('click', this.#overlayHandler);
        }

        if (this.#keydownHandler) {
            document.removeEventListener('keydown', this.#keydownHandler);
        }


        this.#closeHandler = null;
        this.#saveHandler = null;
        this.#overlayHandler = null;
        this.#keydownHandler = null;


        if (this._element) {
            this._element.remove();
            this._element = null;
        }
    }
}