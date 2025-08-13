type User = {
  id: string;
  name: string; // required
  gender: string | null;
  email: string | null;
  birthDate: Date; // required
  birthPlace: string | null;
  nationality: string | null;
  CPF: string; // required
  createdAt: Date | null;
  updatedAt: Date | null;
  deletedAt: Date | null;
};

export type { User };
