import { render, screen } from '@testing-library/react';

import { Advantages } from './Advantages';

describe('Advantages', () => {
  it('renders the supply standard and three advantages', () => {
    render(<Advantages />);

    expect(
      screen.getByRole('heading', { name: 'Надежный стандарт снабжения' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Преимущества АСД Агроспецдеталь')).toBeInTheDocument();
    expect(screen.getByText('Гарантии и сервис')).toBeInTheDocument();
    expect(screen.getByText('Контроль надежности')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Каждая позиция проходит строгий регламент подтверждения подлинности и соответствия заводским допускам.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Трехуровневая система контроля каждой поступающей партии'),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Прямые контракты с сертифицированными производителями комплектующих Claas и John Deere без посредников.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Прямые контракты с европейскими заводами. Полная сертификация и паспорт качества на каждую единицу.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'OEM Качество' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Инструментальная дефектовка каждой партии на складе: геометрия, твердость сплавов, герметичность узлов.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Инструментальный тест сплавов, геометрических допусков и маркировки перед отправкой аграриям.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Входной контроль' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Автоматизированный складской комплекс позволяет скомплектовать и передать заказ в доставку за 40 минут.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Сокращаем критический простой комбайнов и тракторов в посевную и уборочную кампании до минимума.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Экспресс-логистика' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Минимум простоя техники')).toBeInTheDocument();
    expect(screen.getByText('100% заводской ресурс.')).toBeInTheDocument();
    expect(screen.getByText('Гарантия до 12 месяцев.')).toBeInTheDocument();
    expect(screen.getByText('Отгрузка 24/7 в сезон')).toBeInTheDocument();
  });
});
