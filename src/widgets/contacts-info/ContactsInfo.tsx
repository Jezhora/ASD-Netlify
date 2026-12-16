import {
  ContactsChannels,
  ContactsForm,
  ContactsInfoHeader,
  ContactsRequisites,
} from './ui';

export function ContactsInfo() {
  return (
    <section className="bg-appCatalogBackground max-w-page relative mx-auto flex w-full flex-col gap-6 px-4 pt-8 pb-12 md:gap-8 md:px-20 md:pt-10 md:pb-16 lg:px-16 lg:pt-12 lg:pb-20">
      <ContactsInfoHeader />
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,26rem)] lg:items-stretch lg:gap-6">
        <div className="order-1 lg:col-start-1 lg:row-start-1">
          <ContactsChannels />
        </div>
        <div className="order-2 h-full lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ContactsForm />
        </div>
        <div className="order-3 lg:col-start-1 lg:row-start-2">
          <ContactsRequisites />
        </div>
      </div>
    </section>
  );
}
