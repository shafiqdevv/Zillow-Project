
import Search from "../../../../components/common/Search";

import StatusFilter from "./StatusFilter";
import PriceFilter from "./PriceFilter";
import RoomsFilter from "./RoomsFilter";
import PropertyTypeFilter from "./PropertyTypeFilter";

function PropertyFilterBar({
  activeType,
  onTypeChange,
  onPriceApply,
  onRoomsApply,
  onPropertyTypeApply,
}) {
  return (
    <div className="sticky top-0 z-20 mt-13 flex flex-wrap bg-white lg:mt-0 lg:flex-row lg:items-end lg:gap-5">
      <div className="flex w-full justify-center px-5 py-2 lg:w-auto lg:flex-1 lg:py-0">
        <div className="w-full max-w-125 lg:max-w-none">
          <Search size="small" />
        </div>
      </div>

      <div className="flex w-full items-center justify-center gap-1 overflow-x-auto bg-white px-5 py-2 md:overflow-visible lg:w-auto lg:gap-5 lg:py-0">
        <StatusFilter
          activeType={activeType}
          onTypeChange={onTypeChange}
        />

        <PriceFilter
          activeType={activeType}
          onApply={onPriceApply}
        />

        <RoomsFilter onApply={onRoomsApply} />

        <PropertyTypeFilter onApply={onPropertyTypeApply} />
      </div>
    </div>
  );
}

export default PropertyFilterBar;
