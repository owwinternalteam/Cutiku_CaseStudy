/** Pesan error merah di bawah isian form. Kosong kalau tidak ada error. */
export function FieldError({ message }: { message: string | undefined }) {
  return message ? (
    <p role="alert" className="text-caption text-surface-danger">
      {message}
    </p>
  ) : null;
}
