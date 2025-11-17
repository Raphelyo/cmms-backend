import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCamposCiclos1758651804159 implements MigrationInterface {
    name = 'AddCamposCiclos1758651804159'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "ciclos" (
            "id" SERIAL NOT NULL,
            "descricao" character varying NOT NULL,
            "periodicidade_dias" integer NOT NULL,
            "dt_proxima_execucao" TIMESTAMP NOT NULL,
            "dt_ultima_execucao" TIMESTAMP,
            "ativo" boolean NOT NULL DEFAULT true,
            CONSTRAINT "PK_c061a923a07717db82ec1e5766a" PRIMARY KEY ("id")
        )`);

        // Removendo apenas colunas que não serão mais usadas
        await queryRunner.query(`ALTER TABLE "ordens_servico" DROP COLUMN "tipo_servico_id"`);
        await queryRunner.query(`ALTER TABLE "ordens_servico" DROP COLUMN "fornecedor_id"`);
        await queryRunner.query(`ALTER TABLE "ordens_servico" DROP COLUMN "tecnico_id"`);
        await queryRunner.query(`ALTER TABLE "ordens_servico" DROP COLUMN "prioridade"`);

        // 🔹 REMOVIDO o DROP TYPE prioridade, para preservar o enum existente
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Rollback para restaurar colunas (se necessário)
        await queryRunner.query(`ALTER TABLE "ordens_servico" ADD COLUMN "prioridade" prioridade`);
        await queryRunner.query(`ALTER TABLE "ordens_servico" ADD COLUMN "tecnico_id" integer`);
        await queryRunner.query(`ALTER TABLE "ordens_servico" ADD COLUMN "fornecedor_id" integer`);
        await queryRunner.query(`ALTER TABLE "ordens_servico" ADD COLUMN "tipo_servico_id" integer`);

        await queryRunner.query(`DROP TABLE "ciclos"`);
    }
}
