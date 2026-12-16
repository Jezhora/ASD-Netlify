import { cabinetContent } from '../config/content';
import {
  CabinetActions,
  CabinetFeatures,
  CabinetHeader,
  CabinetMobileBadge,
} from './index';

export function CabinetMobile() {
  return (
    <div className="relative flex max-w-full flex-col md:hidden">
      <CabinetMobileBadge />
      <CabinetHeader
        description={cabinetContent.descriptionMobile}
        className="mb-4.5"
        titleClassName="text-2xl leading-7.5 tracking-0 pb-2"
        descriptionClassName="text-appFooterMobileText max-w-none text-sm leading-[22.75px]"
      />
      <CabinetFeatures variant="row" />
      <CabinetActions
        iconCircle={false}
        className="flex-col gap-2.5 pt-0"
        actionClassName="w-full"
      />
    </div>
  );
}
