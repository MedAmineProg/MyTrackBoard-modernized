const { z } = require("zod");

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, "invalid id");

// ---- Auth ----
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "password is required"),
});

// ---- Employe (multipart: text fields validated after multer) ----
const employeRegisterSchema = z.object({
  nom: z.string().trim().min(1),
  prenom: z.string().trim().min(1),
  email: z.string().trim().email(),
  password: z.string().min(8, "password should be at least 8 characters"),
  adresse: z.string().trim().min(1),
  tel: z.coerce.number(),
  situ_fam: z.string().trim().optional(),
  loginStatus: z.string().trim().optional(),
});

const employeUpdateSchema = employeRegisterSchema.partial();

// ---- Conge (leave request) ----
const congeSchema = z.object({
  type_conge: z.string().trim().min(1),
  date_debutconge: z.coerce.date(),
  date_finconge: z.coerce.date(),
  employe: objectId.optional(),
});

// ---- Demande (generic request) ----
const demandeSchema = z.object({
  type: z.string().trim().optional(),
  description: z.string().trim().optional(),
  status: z.string().trim().optional(),
  employe: objectId.optional(),
});

// ---- Horaire (work schedule) ----
const horaireSchema = z.object({
  heure_arrive: z.string().trim().min(1),
  heure_pause: z.string().trim().min(1),
  heure_sortie: z.string().trim().min(1),
  employe: objectId.optional(),
});

// ---- Paiement (payment) ----
const paiementSchema = z.object({
  type_paie: z.string().trim().min(1),
  employe: objectId.optional(),
});

// ---- Message ----
const messageSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  par: z.string().trim().optional(),
  employe: objectId.optional(),
});

// ---- Document (multipart: `file` is added by the controller from req.file) ----
const documentSchema = z.object({
  type: z.string().trim().min(1),
  description: z.string().trim().min(1),
  employe: objectId.optional(),
});

// ---- Calendar event ----
const calendarSchema = z.object({
  title: z.string().trim().min(1),
  start: z.coerce.date(),
  end: z.coerce.date(),
});

module.exports = {
  loginSchema,
  employeRegisterSchema,
  employeUpdateSchema,
  congeSchema,
  demandeSchema,
  horaireSchema,
  paiementSchema,
  messageSchema,
  documentSchema,
  calendarSchema,
};
