export const RESPONSE_TEMPLATES = {
    greeting: {
        name: "Приветствие",
        text: "Здравствуйте! Благодарим вас за обращение в нашу службу поддержки."
    },
    inProgress: {
        name: "В работе",
        text: "Мы уже работаем над вашим обращением. В ближайшее время специалист свяжется с вами для уточнения деталей."
    },
    solution: {
        name: "Решение проблемы",
        text: "Для решения вашей проблемы рекомендуем выполнить следующие действия:"
    },
    closing: {
        name: "Закрытие обращения",
        text: "Ваше обращение было успешно обработано. Если у вас возникнут дополнительные вопросы, обращайтесь!"
    },
    technical: {
        name: "Технические неполадки",
        text: "Мы зафиксировали техническую неполадку. Наши специалисты уже работают над её устранением."
    }
};

export const UserAction = {
    UPDATE_TICKET: 'UPDATE_TICKET',
    ADD_TICKET: 'ADD_TICKET',
    DELETE_TICKET: 'DELETE_TICKET',
};

export const UpdateType={
    PATCH: 'PATCH',
    MINOR: 'MINOR',
    MAJOR: 'MAJOR',
    INIT: 'INIT',
};