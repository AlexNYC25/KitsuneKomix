import type { z } from "zod";

import { dbSchema } from "../database/db";
import { serverEnvSchema } from "../env/server";
import { standardEnvSchema } from "../env/standard";

export const nodeEnvSchema = serverEnvSchema.extend({
  ...dbSchema.shape,
  ...standardEnvSchema.shape,
});

export type NodeEnvConfig = z.output<typeof nodeEnvSchema>