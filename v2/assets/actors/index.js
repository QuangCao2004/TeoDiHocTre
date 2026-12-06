import { teoActor } from './teo.js';
import { principalActor } from './principal.js';
import { guardActor } from './guard.js';
import { authorFoxActor } from './author-fox.js';

export { teoActor, principalActor, guardActor, authorFoxActor };

/**
 * Registers the core cast actors onto TrollKit.
 */
export function registerCoreActors(engine) {
  engine
    .registerActor('teo', teoActor)
    .registerActor('principal', principalActor)
    .registerActor('guard', guardActor)
    .registerActor('author_fox', authorFoxActor);
}
