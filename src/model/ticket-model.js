import Observable from "../framerwork/observable.js";
import {UpdateType, UserAction} from "../const.js";

export default class TicketModel extends Observable {
    #tasksApiService = null;
    #tickets = [];
    #filter = {
        status: 'all',
        priority: 'all',
        date: null
    };

    constructor(tasksApiService) {
        super();
        this.#tasksApiService = tasksApiService;
        this.#tasksApiService.tasks.then((tasks) => {
            console.log(tasks);
        });

    }

    async init() {
        try {
            const tickets = await this.#tasksApiService.tasks;
            this.#tickets = tickets
        } catch(err) {
            this.#tickets = [];
        }
        this._notify(UpdateType.INIT);
    }



    get tickets() {
        return this.#applyFilters(this.#tickets);
    }

    get allTickets() {
        return this.#tickets;
    }

    #applyFilters(tickets) {
        return tickets.filter(ticket => {
            const statusMatch = this.#filter.status === 'all' || ticket.status === this.#filter.status;
            const priorityMatch = this.#filter.priority === 'all' || ticket.priority === this.#filter.priority;
            const dateMatch = !this.#filter.date || ticket.createdDate === this.#filter.date;

            return statusMatch && priorityMatch && dateMatch;
        });
    }

    async addTicket(title, description, phone, priority) {
        const newTicket = {
            title,
            description,
            phone,
            priority,
            status: 'open',
            createdDate: this.#getCurrentDate(),
            author: 'Зуфар Файзетдинов'
        };
        try{
            const createdTicket = await this.#tasksApiService.addTicket(newTicket);
            this.#tickets.push(createdTicket);
            this._notify(UserAction.ADD_TICKET, createdTicket);
            return createdTicket;
        }
        catch (err) {
            console.error('Ошибка при добавлении задачи на сервер:', err);
            throw err;
        }


        this._notify();
    }

    #getCurrentDate() {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();
        return `${year}-${month}-${day}`; // Формат YYYY-MM-DD
    }

    async updateTicket(updatedTicket) {
        try {
            const savedTicket = await this.#tasksApiService.updateTicket(updatedTicket);
            const index = this.#tickets.findIndex(ticket => ticket.id === savedTicket.id);
            if (index !== -1) {
                this.#tickets[index] = savedTicket;
                this._notify(UserAction.UPDATE_TICKET, savedTicket);
            }
        } catch (err) {
            console.error('Ошибка при обновлении задачи на сервере:', err);
            throw err;
        }
    }

    async removeTicket(ticketId) {
        try {
            const success = await this.#tasksApiService.deleteTicket(ticketId);
            if (success) {
                this.#tickets = this.#tickets.filter(ticket => ticket.id !== ticketId);
                this._notify(UserAction.DELETE_TICKET, ticketId);
            }
        } catch (err) {
            console.error('Ошибка при удалении задачи с сервера:', err);
            throw err;
        }
    }

    filterTickets(status, priority, date) {
        this.#filter = { status, priority, date };
        this._notify();
    }

    findById(ticketId) {
        return this.#tickets.find(ticket => ticket.id === ticketId);
    }
}