import { cabinetContent } from '../config/content';
import { CabinetActions, CabinetFeatures, CabinetHeader } from './index';

export function CabinetTablet() {
  return (
    <div className="relative hidden max-w-175 flex-col gap-4 md:flex lg:hidden">
      <CabinetHeader
        description={cabinetContent.descriptionTablet}
        titleClassName="text-3xl leading-[37.5px] tracking-0 font-extrabold"
        descriptionClassName="max-w-[580px] text-sm leading-5 text-appFooterMobileText"
      />
      <CabinetFeatures variant="pill" />
      <CabinetActions
        iconCircle={false}
        className="pt-2"
      />
    </div>
  );
}
