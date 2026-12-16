import { SelectMenu } from "@/components/shared/select-menu";
import type { EmployeeFormValues } from "../schema";

type WfhValue = Pick<EmployeeFormValues, "wfhKind" | "wfhDays">;

/** Pilihan jatah WFH yang umum dipakai. Angka lain bisa diubah di drawer karyawan */
const WFH_OPTIONS: { label: string; value: WfhValue }[] = [
  { label: "Unlimited", value: { wfhKind: "unlimited", wfhDays: 4 } },
  { label: "2 per month", value: { wfhKind: "per_month", wfhDays: 2 } },
  { label: "4 per month", value: { wfhKind: "per_month", wfhDays: 4 } },
  { label: "8 per month", value: { wfhKind: "per_month", wfhDays: 8 } },
  { label: "No WFH", value: { wfhKind: "none", wfhDays: 4 } },
];

/** Jatah WFH bawaan untuk karyawan baru: 4 per bulan */
export const DEFAULT_WFH: WfhValue = { wfhKind: "per_month", wfhDays: 4 };

const keyOf = (value: WfhValue) =>
  value.wfhKind === "per_month" ? `per_month-${value.wfhDays}` : value.wfhKind;

type WfhSelectProps = {
  id: string;
  value: WfhValue;
  onChange: (value: WfhValue) => void;
};

/** Jatah WFH di dialog tambah karyawan: tidak terbatas, N per bulan, atau tidak boleh WFH. */
export function WfhSelect({ id, value, onChange }: WfhSelectProps) {
  return (
    <SelectMenu
      id={id}
      value={keyOf(value)}
      placeholder="Choose WFH allowance"
      options={WFH_OPTIONS.map((option) => ({ value: keyOf(option.value), label: option.label }))}
      onChange={(key) => {
        const option = WFH_OPTIONS.find((item) => keyOf(item.value) === key);
        if (option) onChange(option.value);
      }}
    />
  );
}
