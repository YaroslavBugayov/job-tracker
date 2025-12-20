const dateToDottedFormat = (date: Date) => {
    const dateString = date.toISOString().split('T')[0].split('-').reverse().join('.');
    const timeString = date.toTimeString().split(' ')[0].slice(0, 5);
    return `${dateString} ${timeString}`;
};

export { dateToDottedFormat };
