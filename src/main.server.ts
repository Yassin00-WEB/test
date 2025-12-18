import { AppServerModule } from './app/app.server.module';

// Pour le rendu côté serveur avec un module (non standalone),
// on exporte directement le module serveur. Angular SSR (CommonEngine)
// attend soit un Type<{}> (module), soit une fonction de bootstrap.
export default AppServerModule;
