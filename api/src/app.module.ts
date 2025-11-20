import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';

// Import modules
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { WorkspacesModule } from './modules/workspaces/workspaces.module';
import { TestsModule } from './modules/tests/tests.module';
import { QuestionsModule } from './modules/questions/questions.module';
import { SessionsModule } from './modules/sessions/sessions.module';
import { ParticipantsModule } from './modules/participants/participants.module';


// Import services
import { SupabaseService } from './services/supabase/supabase.service';

// Import guards
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { RolesGuard } from './common/guards/roles.guard';
import { WorkspaceGuard } from './common/guards/workspace.guard';
import { AuthGuard } from './common/guards/auth.guard';

// Import JWT
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'default-secret',
      signOptions: { expiresIn: '7d' },
    }),
    
    // Business modules - AuthModule must be first to provide AuthService
    AuthModule,
    UsersModule,
    WorkspacesModule,
    TestsModule,
    QuestionsModule,
    SessionsModule,
    ParticipantsModule,
  ],
  providers: [
    SupabaseService,
    JwtService,
    // Global guards - JwtAuthGuard handles @Public() decorator for public routes
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    {
      provide: APP_GUARD,
      useClass: WorkspaceGuard,
    },
  ],
})
export class AppModule {}