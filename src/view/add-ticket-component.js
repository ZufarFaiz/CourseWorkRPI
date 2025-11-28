import {AbstractComponent} from "../framerwork/view/abstract-component.js";

function createAddTicketTemplate(isExpanded = false) {
    const formContent = isExpanded ? `
    <form id="new-ticket-form">
      <div class="form-group">
        <label for="ticket-title">Заголовок *</label>
        <input type="text" id="ticket-title" placeholder="Краткое описание проблемы" required>
      </div>
      
      <div class="form-group">
        <label for="ticket-description">Описание *</label>
        <textarea id="ticket-description" rows="4" placeholder="Подробное описание проблемы" required></textarea>
      </div>

      <div class="form-group">
        <label for="ticket-phone">Телефон пользователя *</label>
        <input type="tel" id="ticket-phone" placeholder="+7 (XXX) XXX-XX-XX" required>
      </div>
      
      <div class="form-group">
        <label for="ticket-priority">Приоритет</label>
        <select id="ticket-priority">
          <option value="low">Низкий</option>
          <option value="medium" selected>Средний</option>
          <option value="high">Высокий</option>
        </select>
      </div>
      
      <div class="form-actions">
        <button type="button" class="btn-success">Создать заявку</button>
        <button type="button" class="btn-secondary" id="cancel-btn">Отмена</button>
      </div>
    </form>
  ` : '';

    return `
    <div class="ticket-form-container">
      <div class="ticket-form-header ${isExpanded ? 'expanded' : ''}">
        <h2 class="section-title">
          <span>Создание новой заявки</span>
          <button class="toggle-form-btn" id="toggle-form-btn">
            ${isExpanded ? '−' : '+'}
          </button>
        </h2>
      </div>
      ${formContent}
    </div>
  `;
}

export default class AddTicketComponent extends AbstractComponent {
    #onSubmit = null;
    #isExpanded = false;

    constructor(onSubmit) {
        super();
        this.#onSubmit = onSubmit;
    }

    get template() {
        return createAddTicketTemplate(this.#isExpanded);
    }

    get element() {
        if (!this._element) {
            this._element = this.createElement(this.template);
            this.#setEventListeners();
        }
        return this._element;
    }

    #setEventListeners() {
        const toggleButton = this._element.querySelector('#toggle-form-btn');
        toggleButton.addEventListener('click', () => this.#toggleForm());


        if (this.#isExpanded) {
            this.#setFormEventListeners();
        }
    }

    #setFormEventListeners() {
        const submitButton = this._element.querySelector('.btn-success');
        const cancelButton = this._element.querySelector('#cancel-btn');

        if (submitButton) {
            submitButton.addEventListener('click', () => {
                if (this.#validateForm()) {
                    this.#onSubmit(this.getFormData());
                    this.clearForm();
                    this.#toggleForm();
                }
            });
        }

        if (cancelButton) {
            cancelButton.addEventListener('click', () => this.#toggleForm());
        }
    }

    #toggleForm() {
        this.#isExpanded = !this.#isExpanded;


        const newElement = this.createElement(this.template);
        this._element.replaceWith(newElement);
        this._element = newElement;


        this.#setEventListeners();
    }

    #validateForm() {
        if (!this.#isExpanded) return false;

        const title = this._element.querySelector('#ticket-title').value;
        const description = this._element.querySelector('#ticket-description').value;
        const phone = this._element.querySelector('#ticket-phone').value;

        if (!title.trim()) {
            alert('Заголовок обязателен для заполнения');
            return false;
        }

        if (!description.trim()) {
            alert('Описание обязательно для заполнения');
            return false;
        }

        if (!phone.trim()) {
            alert('Телефон обязателен для заполнения');
            return false;
        }

        return true;
    }

    getFormData() {
        if (!this.#isExpanded) return null;

        return {
            title: this._element.querySelector('#ticket-title').value,
            description: this._element.querySelector('#ticket-description').value,
            phone: this._element.querySelector('#ticket-phone').value,
            priority: this._element.querySelector('#ticket-priority').value
        };
    }

    clearForm() {
        if (!this.#isExpanded) return;

        this._element.querySelector('#ticket-title').value = '';
        this._element.querySelector('#ticket-description').value = '';
        this._element.querySelector('#ticket-phone').value = '';
        this._element.querySelector('#ticket-priority').value = 'medium';
    }

}