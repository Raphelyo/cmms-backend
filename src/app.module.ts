import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ormconfig } from './config/ormconfig';
import { EquipamentosModule } from './equipamentos/equipamentos.module';
import { OSModule } from './os/os.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { HealthController } from './infra/health.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot(ormconfig),
    EquipamentosModule,
    OSModule,
    UsuariosModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
