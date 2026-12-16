type DeliveryMobileStatProps = {
  value: string;
  caption: string;
};

export function DeliveryMobileStat({ value, caption }: DeliveryMobileStatProps) {
  return (
    <li className="border-appBorderMobile backdrop-blur-backdropFilter bg-appClaasBackground rounded-footerMobile flex flex-col gap-[4.5px] border px-2.5 pt-2.5 pb-[11.5px]">
      <p className="text-textLight text-xl leading-7 font-extrabold">{value}</p>
      <p className="text-appFooterMobileText text-xs leading-4.5">{caption}</p>
    </li>
  );
}
