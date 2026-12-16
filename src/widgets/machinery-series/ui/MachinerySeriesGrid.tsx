import { machinerySeries } from '../config/content';
import { MachinerySeriesCard } from './index';

export function MachinerySeriesGrid() {
  return (
    <ul className="hidden gap-4 md:grid md:grid-cols-4">
      {machinerySeries.map((series) => (
        <li
          key={series.id}
          className="flex"
        >
          <MachinerySeriesCard series={series} />
        </li>
      ))}
    </ul>
  );
}
