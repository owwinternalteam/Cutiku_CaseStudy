/** Hasil hitung kapasitas tim untuk satu pengajuan (K-05). */
export type TeamCapacity = {
  /** Yang off di tanggal itu, termasuk pengaju */
  off: number;
  teamSize: number;
  /** Persentase tim yang off, dibulatkan */
  percent: number;
  /** true kalau mencapai batas kebijakan ("When ≥ 30% of a team is off"). Hanya peringatan, tidak memblokir */
  atLimit: boolean;
};

/**
 * Kapasitas tim kalau pengajuan ini disetujui: rekan yang sudah off + pengaju sendiri.
 * Dipakai di form pengajuan (K-05) dan kartu approval admin (A-02) supaya angkanya sama.
 */
export function getTeamCapacity(
  teammatesOff: number,
  teamSize: number,
  limitPercent: number,
): TeamCapacity {
  const off = teammatesOff + 1;
  const percent = teamSize > 0 ? Math.round((off / teamSize) * 100) : 0;
  return { off, teamSize, percent, atLimit: teamSize > 0 && percent >= limitPercent };
}
