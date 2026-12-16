import { SelectMenu } from "@/components/shared/select-menu";

type TeamSelectProps = {
  id: string;
  teams: string[];
  value: string;
  onChange: (team: string) => void;
  invalid?: boolean;
};

/** Pilih tim karyawan. Kosong = belum dipilih. */
export function TeamSelect({ teams, ...props }: TeamSelectProps) {
  return (
    <SelectMenu
      placeholder="Choose a team"
      options={teams.map((team) => ({ value: team, label: team }))}
      {...props}
    />
  );
}
