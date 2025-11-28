import {AbstractComponent} from "../framerwork/view/abstract-component.js";


function createFilterTemplate() {
    return `<div class="sidebar">
    <h2 class="section-title">Фильтры</h2>
    
    <div class="filter-group">
      <label for="status-filter">Статус</label>
      <select id="status-filter">
        <option value="all">Все статусы</option>
        <option value="open">Открыт</option>
        <option value="in-progress">В работе</option>
        <option value="closed">Закрыт</option>
      </select>
    </div>
    
    <div class="filter-group">
      <label for="priority-filter">Приоритет</label>
      <select id="priority-filter">
        <option value="all">Все приоритеты</option>
        <option value="low">Низкий</option>
        <option value="medium">Средний</option>
        <option value="high">Высокий</option>
      </select>
    </div>
    
    <div class="filter-group">
      <label for="date-filter">Дата создания</label>
      <input type="date" id="date-filter">
    </div>
    
    <button id="apply-filters">Применить фильтры</button>
    <button id="reset-filters" class="btn-secondary">Сбросить</button>
    
    <div class="template-list">
      <h2 class="section-title">Шаблоны ответов</h2>
      
      <div class="template-item">
        <div class="template-title">Приветствие</div>
        <div class="template-content">Здравствуйте! Благодарим за обращение в нашу службу поддержки...</div>
      </div>
      
      <div class="template-item">
        <div class="template-title">Решение проблемы</div>
        <div class="template-content">Для решения вашей проблемы выполните следующие действия...</div>
      </div>
      
      <div class="template-item">
        <div class="template-title">Эскалация</div>
        <div class="template-content">Ваш запрос передан специалисту для более детального рассмотрения...</div>
      </div>
      
      <div class="template-item">
        <div class="template-title">Закрытие обращения</div>
        <div class="template-content">Благодарим за обращение. Если у вас возникнут дополнительные вопросы...</div>
      </div>
    </div>
  </div>`;
}

export default class FilterComponent extends AbstractComponent {
    #onFilterChange = null;

    constructor(onFilterChange) {
        super();
        this.#onFilterChange = onFilterChange;
    }

    get template() {
        return createFilterTemplate();
    }

    get element() {
        if (!this._element) {
            this._element = this.createElement(this.template);

            const applyButton = this._element.querySelector('#apply-filters');
            const resetButton = this._element.querySelector('#reset-filters');

            applyButton.addEventListener('click', () => this.#handleFilterApply());
            resetButton.addEventListener('click', () => this.#handleFilterReset());
        }
        return this._element;
    }

    #handleFilterApply() {
        const status = this._element.querySelector('#status-filter').value;
        const priority = this._element.querySelector('#priority-filter').value;
        const date = this._element.querySelector('#date-filter').value;

        this.#onFilterChange(status, priority, date);
    }

    #handleFilterReset() {
        this._element.querySelector('#status-filter').value = 'all';
        this._element.querySelector('#priority-filter').value = 'all';
        this._element.querySelector('#date-filter').value = '';

        this.#onFilterChange('all', 'all', null);
    }
}