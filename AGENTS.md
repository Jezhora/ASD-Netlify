<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# ASD frontend

Интерфейс на русском. Стек: Next.js App Router, React, TypeScript, Tailwind CSS 4, pnpm.

## FSD

Код живёт в `src` и импортируется только вниз по слоям:

`app` → `widgets` → `features` → `entities` → `shared`

- `app` — маршруты, layout и провайдеры. Страницы собирают виджеты и не содержат переиспользуемую вёрстку.
- `widgets` — самостоятельные блоки страницы. Пример: `src/widgets/header`.
- `features` — действия пользователя.
- `entities` — бизнес-сущности.
- `shared` — токены, утилиты и UI без доменной логики. Пример: `src/shared/ui/logo`.

Хедер импортируется из `@/widgets/header/Header`. Наружу не импортировать файлы из `ui` и `config` другого слайса. Общие данные описывать один раз: пункты хедера лежат в `src/widgets/header/config/navigation.ts`, ссылки рисует один `HeaderNavLink`. Круглые иконки-ссылки — `@/shared/ui/icon-link`.

Ниже 768px вместо текстового меню — кнопки кабинета, корзины и бургер. Бургер открывает ту же навигацию. Меню закрывается повторным нажатием на бургер, кликом по пункту и кликом вне меню. С 768px показывается прежний хедер: логотип, пункты и кнопка кабинета. От 768px до 1024px отступы компактнее, с 1024px — просторные.

Футер импортируется из `@/widgets/footer/Footer`. Тексты и ссылки задаются один раз в `src/widgets/footer/config/content.ts`, адреса страниц — в `PAGES`. Колонку рисует `FooterSection`, список ссылок — `FooterLinks` через один `FooterLink`, строку контакта с иконкой — `FooterContactRow`. Ниже 768px показывается `FooterMobile`: логотип `@/shared/ui/logo`, описание, карточка контактов и два ряда ссылок. Фон `bg-appFooterBg`, текст `text-textFooter`, телефон `text-appPrimary`, иконки `text-appFooterIcon`, рамка карточки и разделитель `border-appBorderFooter`. С 768px до 1024px — `FooterTablet`: четыре колонки (бренд, каталог, информация, связь), контакты парами через `FooterContactPair`. С 1024px — прежний футер с `FooterContacts`. Копирайт компактных версий общий. Подписи `text-appFooterTextSecondary`, ссылка OEM и статус склада `text-textLight`.

Главная собирает `@/widgets/hero/Hero`. Тексты лежат в `src/widgets/hero/config/content.ts`. Ниже 768px показывается `HeroMobile`: фон `public/backgrounds/heroBg.png`, бейдж `HeroMobileBadge`, заголовок и карточка поиска в `HeroMobileContent`, плашки `HeroMobileHighlights`. Поиск — `HeroMobileSearch`: подпись, поле OEM и кнопка на всю ширину. С 768px до 1024px — `HeroTablet`: фон `public/backgrounds/heroBgTablet.png`, бейдж `HeroTabletBadge`, заголовок и поиск в `HeroTabletContent`, плашки `HeroTabletHighlights`. С 1024px фон `public/backgrounds/heroBg.png`, блок `HeroContent` и кнопка `HeroScrollButton`. Бейдж планшета и мобильной версии рисует `HeroBadge`. Поиск планшета и десктопа — `HeroSearch` на кнопке `@/shared/ui/button`. Оба поиска отправляют OEM-номер в каталог через `useHeroSearch`. Плашку рисует `HeroHighlight`. Заголовок `text-appPrimary`, подзаголовок `text-appFooterMobileText`, затемнение `bg-appTertiary`.

Ниже героя главная собирает `@/widgets/popular-products/PopularProducts`. Тексты и товары задаются один раз в `config/content.ts`. Шапка — `PopularProductsHeader`: подпись и заголовок в `PopularProductsHeading`, ссылка «Полный каталог категорий» в каталог. компоненты из `ui` импортируются через `index.ts`. Сетку рисует `PopularProductsGrid`, карточку этой секции — `ProductCard` (бренд `ProductBrand` картинкой из `public/brands`, статус `ProductStock`, название `ProductTitle`, фото `ProductImage` из `public/popularProduct`, низ карточки `ProductFooter`). «Подробнее» ведёт в каталог с первым OEM-номером. Светлая кнопка со стрелкой — `@/shared/ui/arrow-pill`, кружок стрелки в «Подробнее» John Deere `bg-appSecondary`, у Claas `bg-appTertiary`, текст John Deere `text-appSecondary`, у Claas `text-appTertiary`. Карточка John Deere `bg-appSecondary` с рамкой `border-appCardBorder`, карточка Claas `bg-appTertiary` с рамкой `border-appBorderMobile`. Тень John Deere `shadow-shadowLight`, у Claas вместе `--shadow-soft` и `--shadow-hard`, на планшете и в мобильной версии та же. Заголовок `text-appPrimary`, подпись `text-appStatusText`. С 768px до 1024px показывается `PopularProductsTablet`: подпись «Складская программа» и заголовок через `PopularProductsHeading` со стилями планшета, текстовая ссылка в `PopularProductsTabletHeader`, сетка из двух колонок `PopularProductsTabletGrid`. Карточку рисует `ProductTabletCard`: шильдик OEM `ProductTabletOem`, логотип `ProductBrand`, название, описание и цена в `ProductInfo`, остаток `ProductTabletStock` и кнопка `ProductTabletDetails` через `@/shared/ui/button`, текст John Deere `text-appSecondary`, у Claas `text-appTertiary`. Фон планшетной секции `bg-appTertiary`, карточки используют те же фоны и рамки. Ниже 768px показывается `PopularProductsMobile`: подпись «Каталог комплектующих» и заголовок через `PopularProductsHeading`, ссылка «Все» в `PopularProductsMobileHeader`, список `PopularProductsMobileList`. Карточку рисует `ProductMobileCard`: статус `ProductMobileStock`, бренд `ProductMobileBrand`, название и подписи в `ProductInfo`, цена `ProductMobilePrice`, кнопка `@/shared/ui/button` без стрелки: John Deere `bg-appPrimary` и `text-appSecondary`, Claas `bg-textLight` и `text-appStatusCardTextSecondary`. Фон и рамка карточки те же, что у десктопа и планшета: John Deere `bg-appSecondary` и `border-appCardBorder`, Claas `bg-appTertiary` и `border-appBorderMobile`. наличие `text-appStatusCardText`, склад `text-appBrandClaas`, John Deere `text-appStatusCardText`, Claas `text-appBrandClaas`. Внизу `PopularProductsMobileCatalog`. С 1024px остаётся прежняя секция: сетка `PopularProductsGrid`, карточка `ProductCard`.

Ниже популярных товаров главная собирает `@/widgets/delivery/Delivery`. Тексты лежат в `config/content.ts`. Фон `public/backgrounds/deliveryBg.jpg`, затемнение `bg-appTertiary`. Заголовок и описание рисует `DeliveryContent`, плашки — `DeliveryHighlights` через `DeliveryHighlight` (`bg-appItemBackground`, рамка `border-appBorderMobile`). Кнопка «Перейти в каталог запчастей» — `DeliveryCatalogLink` через `@/shared/ui/button` и ведёт в каталог. Круг стрелки `bg-appItemBorder`. С 768px до 1024px та же кнопка рисует `ArrowRight` без круга. Заголовок `text-appPrimary`, описание `text-appDeliveryDescriptionText`. С 768px до 1024px показывается `DeliveryTablet`: бейдж `DeliveryTabletBadge`, текст в `DeliveryTabletContent`, карточки `DeliveryTabletHighlights` через `DeliveryTabletHighlight`. Заголовок карточки `text-textLight`, подпись `text-appFooterMobileText`. Ниже 768px показывается `DeliveryMobile`: плашки `DeliveryMobileBadges` через `DeliveryMobileBadge` («Собственный автопарк» `bg-textLight` и `text-appStatusCardTextSecondary`, «От 24 часов в хозяйство» `bg-appItemBackground` и `border-appBorderMobile`), заголовок и описание в `DeliveryMobileContent`, карточки `DeliveryMobileStats` через `DeliveryMobileStat` (значение `text-textLight`, подпись `text-appFooterMobileText`, фон `bg-appHighlightBackground`). Кнопка на всю ширину, `ArrowRight` без круга. Затемнение `var(--app-deliveryGradient)`. С 1024px остаётся прежняя секция.

Ниже 768px в layout после футера стоит `@/widgets/quick-actions/QuickActions` и идёт следом за ним в потоке страницы. Действия задаются один раз в `config/actions.ts`, кнопку рисует `QuickActionLink` через `@/shared/ui/button`. «Позвонить» ведёт на `mobileSalesPhone` из `@/shared/config/contacts` (тот же номер, что в мобильном футере), «Подобрать» — в каталог. Светлая кнопка `bg-appBorderTertiary text-appSecondary`, тёмная — базовые стили `Button`. С 768px панель скрыта, нижний отступ страницы тоже.

## Стили

Цвета, тени и скругления брать из переменных `:root` в `src/app/globals.css` и токенов `tailwind.theme.mjs`. В классах это `bg-appPrimary`, `text-textPrimary`, `shadow-shadowHard`, `rounded-full`. Не хардкодить hex, если для цвета уже есть токен. Ширина страницы — `--page-width` (1280px), класс `max-w-page` на общей обёртке в корневом layout.

Порядок импортов задаёт `.prettierrc.cjs`: `next`/`react`, сторонние пакеты, `@/shared`, `@/entities`, `@/features`, `@/widgets`, относительные импорты.
