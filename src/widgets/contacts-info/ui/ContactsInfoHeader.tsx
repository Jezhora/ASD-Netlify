import { contactsInfo } from '../config/content';

export function ContactsInfoHeader() {
  return (
    <div className="flex max-w-3xl flex-col gap-2">
      <p className="text-appSecondary text-sm leading-5 font-semibold">
        {contactsInfo.eyebrow}
      </p>
      <h2 className="text-textPrimary text-2xl leading-8 font-bold tracking-[-0.6px] md:text-4xl md:leading-10 lg:text-5xl lg:leading-12 lg:tracking-[-1.2px]">
        {contactsInfo.title}
      </h2>
      <p className="text-textFooter text-sm leading-5 md:text-base md:leading-6">
        {contactsInfo.description}
      </p>
    </div>
  );
}
