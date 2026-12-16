import { notFoundContent } from '../config/content';
import { NotFoundHint } from './NotFoundHint';

export function NotFoundHints() {
  return (
    <section className="relative z-10 -mt-8 px-4 pb-12 md:-mt-10 md:px-20 md:pb-16 lg:px-16 lg:pb-20">
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
        {notFoundContent.hints.map((item) => (
          <NotFoundHint
            key={item.id}
            item={item}
          />
        ))}
      </ul>
    </section>
  );
}
