// Invented companies and people. The same number always gives the same company, so nothing has to be downloaded.
export const COMPANY_TOTAL = 10_000;
export const CROWDED_COMPANY = 2;
export const CROWD = 12_000;

const RU = {
  company: (kind, adjective, noun) => `${kind} «${adjective} ${noun}»`,
  address: (street, house) => `ул. ${street}, ${house}`,
  kinds: ['Пекарня', 'Типография', 'Мастерская', 'Кофейня', 'Аптека', 'Студия', 'Верфь', 'Оранжерея', 'Обсерватория', 'Сыроварня', 'Лаборатория', 'Фабрика', 'Библиотека', 'Радиостанция', 'Мельница', 'Почта'],
  adjectives: ['Медный', 'Полярный', 'Тихий', 'Рыжий', 'Быстрый', 'Лунный', 'Бумажный', 'Весёлый', 'Северный', 'Солёный', 'Синий', 'Бархатный', 'Храбрый', 'Ночной', 'Летучий', 'Янтарный', 'Круглый', 'Мятный', 'Горный', 'Старый', 'Стеклянный', 'Добрый', 'Дикий', 'Звёздный', 'Утренний'],
  nouns: ['кит', 'чайник', 'ёж', 'фонарь', 'компас', 'барсук', 'аист', 'паровоз', 'кактус', 'самовар', 'якорь', 'лис', 'маяк', 'жираф', 'зонт', 'пингвин', 'глобус', 'бобр', 'велосипед', 'филин', 'орех', 'трамвай', 'краб', 'будильник', 'дракон'],
  streets: ['Садовая', 'Мостовая', 'Кленовая', 'Речная', 'Вокзальная', 'Портовая', 'Липовая', 'Яблоневая', 'Солнечная', 'Мельничная', 'Озёрная', 'Каштановая'],
  women: ['Анна', 'Вера', 'Дарья', 'Елена', 'Ирина', 'Мария', 'Нина', 'Ольга', 'Полина', 'София', 'Юлия', 'Алиса'],
  men: ['Антон', 'Борис', 'Глеб', 'Денис', 'Егор', 'Иван', 'Кирилл', 'Лев', 'Марк', 'Олег', 'Павел', 'Тимур'],
  surnames: ['Соколов', 'Морозов', 'Лебедев', 'Орлов', 'Зайцев', 'Виноградов', 'Белов', 'Комаров', 'Киселёв', 'Журавлёв', 'Воробьёв', 'Фролов', 'Дроздов', 'Калинин', 'Рябов', 'Синицын'],
  femaleSurname: (surname) => `${surname}а`,
  positions: ['Бухгалтер', 'Дизайнер', 'Инженер', 'Менеджер', 'Аналитик', 'Кладовщик', 'Редактор', 'Архитектор', 'Технолог', 'Водитель', 'Программист', 'Директор'],
};

const EN = {
  company: (kind, adjective, noun) => `${adjective} ${noun} ${kind}`,
  address: (street, house) => `${house} ${street} Street`,
  kinds: ['Bakery', 'Printers', 'Workshop', 'Coffee', 'Pharmacy', 'Studio', 'Shipyard', 'Greenhouse', 'Observatory', 'Creamery', 'Laboratory', 'Factory', 'Library', 'Radio', 'Mill', 'Post'],
  adjectives: ['Copper', 'Polar', 'Quiet', 'Ginger', 'Swift', 'Lunar', 'Paper', 'Merry', 'Northern', 'Salty', 'Blue', 'Velvet', 'Brave', 'Midnight', 'Flying', 'Amber', 'Round', 'Minty', 'Mountain', 'Old', 'Glass', 'Kind', 'Wild', 'Starry', 'Morning'],
  nouns: ['Whale', 'Kettle', 'Hedgehog', 'Lantern', 'Compass', 'Badger', 'Stork', 'Engine', 'Cactus', 'Teapot', 'Anchor', 'Fox', 'Lighthouse', 'Giraffe', 'Umbrella', 'Penguin', 'Globe', 'Beaver', 'Bicycle', 'Owl', 'Walnut', 'Tram', 'Crab', 'Clock', 'Dragon'],
  streets: ['Garden', 'Bridge', 'Maple', 'River', 'Station', 'Harbour', 'Linden', 'Orchard', 'Sunny', 'Mill', 'Lake', 'Chestnut'],
  women: ['Anna', 'Vera', 'Daria', 'Elena', 'Irene', 'Maria', 'Nina', 'Olga', 'Pauline', 'Sofia', 'Julia', 'Alice'],
  men: ['Anton', 'Boris', 'Hugo', 'Denis', 'George', 'Ivan', 'Cyril', 'Leo', 'Mark', 'Oliver', 'Paul', 'Tim'],
  surnames: ['Falcon', 'Frost', 'Swan', 'Eagleton', 'Hare', 'Vines', 'White', 'Marsh', 'Baker', 'Crane', 'Sparrow', 'Flores', 'Finch', 'Rowan', 'Hazel', 'Wren'],
  femaleSurname: (surname) => surname,
  positions: ['Accountant', 'Designer', 'Engineer', 'Manager', 'Analyst', 'Storekeeper', 'Editor', 'Architect', 'Technologist', 'Driver', 'Developer', 'Director'],
};

const words = (language) => (language === 'ru' ? RU : EN);

/** A steady number for a number: the same input always gives the same output. */
export function scramble(number) {
  let hash = Math.imul(number ^ 0x9e3779b9, 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);
  return (hash ^ (hash >>> 16)) >>> 0;
}

export function sampleCompany(index, language) {
  const text = words(language);
  // 16 kinds x 25 adjectives x 25 nouns = 10 000 names. 7919 has no common divisor with 10 000, so no name repeats.
  const combination = (index * 7919 + 1234) % COMPANY_TOTAL;
  const kind = text.kinds[combination % 16];
  const adjective = text.adjectives[Math.floor(combination / 16) % 25];
  const noun = text.nouns[Math.floor(combination / 400)];
  const hash = scramble(index);
  return {
    id: `c${index}`,
    name: text.company(kind, adjective, noun),
    address: text.address(text.streets[hash % text.streets.length], 1 + (hash % 97)),
    count: index === CROWDED_COMPANY ? CROWD : 3 + (hash % 38),
  };
}

export function sampleEmployee(companyIndex, index, language) {
  const text = words(language);
  const hash = scramble(companyIndex * 20_011 + index + 1);
  const isWoman = hash % 2 === 0;
  const names = isWoman ? text.women : text.men;
  const surname = text.surnames[(hash >>> 3) % text.surnames.length];
  return {
    id: `c${companyIndex}e${index}`,
    lastName: isWoman ? text.femaleSurname(surname) : surname,
    firstName: names[(hash >>> 8) % names.length],
    position: text.positions[(hash >>> 14) % text.positions.length],
  };
}

export const sampleCompanies = (language, total = COMPANY_TOTAL) => Array.from({ length: total }, (_, index) => sampleCompany(index, language));

export function sampleEmployees(companyId, count, language) {
  const companyIndex = Number(companyId.slice(1));
  return Array.from({ length: count }, (_, index) => sampleEmployee(companyIndex, index, language));
}
