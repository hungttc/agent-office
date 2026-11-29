import { hash32 } from './hash';

export interface PersonName {
  name: string;
  look: 'f' | 'm';
}

// Nomes vietnamitas para os personagens. Sem duplicatas e sem variações quase iguais
// (ex.: Thiago/Tiago), para que cada personagem seja inconfundível no escritório.
const F = [
  'Lan', 'Mai', 'Hoa', 'Linh', 'Hương', 'Trang', 'Huyền', 'Nga', 'Thảo', 'Phương',
  'Trâm', 'Quỳnh', 'Ngọc', 'Hạnh', 'Vân', 'Thu', 'Hằng', 'Chi', 'Duyên', 'Yến',
  'Thủy', 'Giang', 'Hiền', 'Diệp', 'Khánh', 'Tâm', 'Nhi', 'Nhung', 'Oanh', 'Loan',
  'Xuân', 'Kim', 'Bích', 'Giao', 'Hoài', 'Uyên', 'Trinh', 'Quyên', 'Nhàn', 'Vy',
  'Tuyết', 'Thương', 'Lệ', 'Nhu', 'Ánh', 'Băng', 'Châu', 'Diễm', 'Đào', 'Hồng',
  'Thắm', 'Nguyệt', 'Quế', 'Sương', 'Tuyền', 'My', 'Hà', 'Thi', 'Diệu', 'Nhã',
];
const M = [
  'Nam', 'Hùng', 'Dũng', 'Minh', 'Tuấn', 'Quang', 'Hải', 'Long', 'Khang', 'Phúc',
  'Đức', 'Thắng', 'Sơn', 'Hiếu', 'Kiên', 'Trung', 'Vũ', 'Huy', 'Đạt', 'Tùng',
  'Thịnh', 'Hoàng', 'Việt', 'Khôi', 'Bảo', 'Cường', 'Toàn', 'An', 'Phong', 'Thành',
  'Khải', 'Vinh', 'Duy', 'Nghĩa', 'Lộc', 'Hào', 'Phú', 'Quân', 'Tiến', 'Hậu',
  'Thiện', 'Kha', 'Nhật', 'Trường', 'Lâm', 'Khoa', 'Phát', 'Thái', 'Danh', 'Tân',
  'Chiến', 'Lợi', 'Toản', 'Đăng', 'Thức', 'Đông', 'Bách', 'Tín', 'Quốc', 'Bình',
];

export const NAME_POOL: readonly PersonName[] = Object.freeze(
  // Intercala para que nomes vizinhos no pool alternem a dica visual.
  F.flatMap((f, i) => [{ name: f, look: 'f' as const }, ...(M[i] ? [{ name: M[i], look: 'm' as const }] : [])]),
);

/**
 * Escolhe um nome determinístico para `id`, evitando os já usados.
 * Se o pool esgotar, acrescenta um sufixo numérico ("Ana 2").
 */
export function pickName(id: string, used: ReadonlySet<string>): PersonName {
  const n = NAME_POOL.length;
  const start = hash32(id) % n;
  for (let i = 0; i < n; i++) {
    const cand = NAME_POOL[(start + i) % n];
    if (!used.has(cand.name)) return cand;
  }
  const base = NAME_POOL[start];
  for (let k = 2; ; k++) {
    const name = `${base.name} ${k}`;
    if (!used.has(name)) return { name, look: base.look };
  }
}
