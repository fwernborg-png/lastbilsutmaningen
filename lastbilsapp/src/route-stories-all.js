import {loddeVetlandaStories} from './route-lodde-vetlanda.js';
import {routePlaceStories} from './route-stories.js';
import {coastPlaceStories} from './route-stories-coast.js';
import {inlandPlaceStories} from './route-stories-inland.js';
import {e4PlaceStories} from './route-stories-e4-extra.js';

export const allPlaceStories={...coastPlaceStories,...inlandPlaceStories,...e4PlaceStories,...loddeVetlandaStories,...routePlaceStories};
