gdjs.Untitled_32sceneCode = {};
gdjs.Untitled_32sceneCode.localVariables = [];
gdjs.Untitled_32sceneCode.idToCallbackMap = new Map();
gdjs.Untitled_32sceneCode.GDPlayerObjects1= [];
gdjs.Untitled_32sceneCode.GDPlayerObjects2= [];
gdjs.Untitled_32sceneCode.GDPlayerObjects3= [];
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects1= [];
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects2= [];
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects3= [];
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1= [];
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2= [];
gdjs.Untitled_32sceneCode.GDNewSpriteObjects3= [];
gdjs.Untitled_32sceneCode.GDEnemyObjects1= [];
gdjs.Untitled_32sceneCode.GDEnemyObjects2= [];
gdjs.Untitled_32sceneCode.GDEnemyObjects3= [];
gdjs.Untitled_32sceneCode.GDLeft_9595WaypointObjects1= [];
gdjs.Untitled_32sceneCode.GDLeft_9595WaypointObjects2= [];
gdjs.Untitled_32sceneCode.GDLeft_9595WaypointObjects3= [];
gdjs.Untitled_32sceneCode.GDRIght_9595WaypointObjects1= [];
gdjs.Untitled_32sceneCode.GDRIght_9595WaypointObjects2= [];
gdjs.Untitled_32sceneCode.GDRIght_9595WaypointObjects3= [];
gdjs.Untitled_32sceneCode.GDthirst_9595barObjects1= [];
gdjs.Untitled_32sceneCode.GDthirst_9595barObjects2= [];
gdjs.Untitled_32sceneCode.GDthirst_9595barObjects3= [];
gdjs.Untitled_32sceneCode.GDExplosion1Objects1= [];
gdjs.Untitled_32sceneCode.GDExplosion1Objects2= [];
gdjs.Untitled_32sceneCode.GDExplosion1Objects3= [];
gdjs.Untitled_32sceneCode.GDJuiceObjects1= [];
gdjs.Untitled_32sceneCode.GDJuiceObjects2= [];
gdjs.Untitled_32sceneCode.GDJuiceObjects3= [];
gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1= [];
gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects2= [];
gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects3= [];
gdjs.Untitled_32sceneCode.GDLeftBObjects1= [];
gdjs.Untitled_32sceneCode.GDLeftBObjects2= [];
gdjs.Untitled_32sceneCode.GDLeftBObjects3= [];
gdjs.Untitled_32sceneCode.GDRightBObjects1= [];
gdjs.Untitled_32sceneCode.GDRightBObjects2= [];
gdjs.Untitled_32sceneCode.GDRightBObjects3= [];
gdjs.Untitled_32sceneCode.GDEnemyFlying2Objects1= [];
gdjs.Untitled_32sceneCode.GDEnemyFlying2Objects2= [];
gdjs.Untitled_32sceneCode.GDEnemyFlying2Objects3= [];
gdjs.Untitled_32sceneCode.GDDoorObjects1= [];
gdjs.Untitled_32sceneCode.GDDoorObjects2= [];
gdjs.Untitled_32sceneCode.GDDoorObjects3= [];


gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Untitled_32sceneCode.GDNewSpriteObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Untitled_32sceneCode.GDPlayerObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDJuiceObjects1Objects = Hashtable.newFrom({"Juice": gdjs.Untitled_32sceneCode.GDJuiceObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyObjects2Objects = Hashtable.newFrom({"Enemy": gdjs.Untitled_32sceneCode.GDEnemyObjects2});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDLeft_95959595WaypointObjects2Objects = Hashtable.newFrom({"Left_Waypoint": gdjs.Untitled_32sceneCode.GDLeft_9595WaypointObjects2});
gdjs.Untitled_32sceneCode.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.Untitled_32sceneCode.GDEnemyObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Left_Waypoint"), gdjs.Untitled_32sceneCode.GDLeft_9595WaypointObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyObjects2Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDLeft_95959595WaypointObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyObjects2 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].returnVariable(gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getVariables().getFromIndex(0)).setString("right");
}
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyObjects1Objects = Hashtable.newFrom({"Enemy": gdjs.Untitled_32sceneCode.GDEnemyObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDRIght_95959595WaypointObjects1Objects = Hashtable.newFrom({"RIght_Waypoint": gdjs.Untitled_32sceneCode.GDRIght_9595WaypointObjects1});
gdjs.Untitled_32sceneCode.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.Untitled_32sceneCode.GDEnemyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("RIght_Waypoint"), gdjs.Untitled_32sceneCode.GDRIght_9595WaypointObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDRIght_95959595WaypointObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects1[i].returnVariable(gdjs.Untitled_32sceneCode.GDEnemyObjects1[i].getVariables().getFromIndex(0)).setString("left");
}
}
}

}


};gdjs.Untitled_32sceneCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Untitled_32sceneCode.GDEnemyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getVariableString(gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDEnemyObjects2[k] = gdjs.Untitled_32sceneCode.GDEnemyObjects2[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDEnemyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyObjects2 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].getBehavior("Flippable").flipX(false);
}
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Untitled_32sceneCode.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDEnemyObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDEnemyObjects1[i].getVariableString(gdjs.Untitled_32sceneCode.GDEnemyObjects1[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDEnemyObjects1[k] = gdjs.Untitled_32sceneCode.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects1[i].getBehavior("Flippable").flipX(true);
}
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Untitled_32sceneCode.GDPlayerObjects2});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyObjects2Objects = Hashtable.newFrom({"Enemy": gdjs.Untitled_32sceneCode.GDEnemyObjects2});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDExplosion1Objects2Objects = Hashtable.newFrom({"Explosion1": gdjs.Untitled_32sceneCode.GDExplosion1Objects2});
gdjs.Untitled_32sceneCode.asyncCallback10079388 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects3);

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPlayerObjects3.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPlayerObjects3[i].hide(false);
}
}
gdjs.Untitled_32sceneCode.localVariables.length = 0;
}
gdjs.Untitled_32sceneCode.idToCallbackMap.set(10079388, gdjs.Untitled_32sceneCode.asyncCallback10079388);
gdjs.Untitled_32sceneCode.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
for (const obj of gdjs.Untitled_32sceneCode.GDPlayerObjects2) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Untitled_32sceneCode.asyncCallback10079388(runtimeScene, asyncObjectsList)), 10079388, asyncObjectsList);
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Untitled_32sceneCode.GDPlayerObjects2});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyObjects2Objects = Hashtable.newFrom({"Enemy": gdjs.Untitled_32sceneCode.GDEnemyObjects2});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Untitled_32sceneCode.GDPlayerObjects2});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyFlyingObjects2Objects = Hashtable.newFrom({"EnemyFlying": gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects2});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDExplosion1Objects2Objects = Hashtable.newFrom({"Explosion1": gdjs.Untitled_32sceneCode.GDExplosion1Objects2});
gdjs.Untitled_32sceneCode.asyncCallback12972844 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects3);

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPlayerObjects3.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPlayerObjects3[i].hide(false);
}
}
gdjs.Untitled_32sceneCode.localVariables.length = 0;
}
gdjs.Untitled_32sceneCode.idToCallbackMap.set(12972844, gdjs.Untitled_32sceneCode.asyncCallback12972844);
gdjs.Untitled_32sceneCode.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
for (const obj of gdjs.Untitled_32sceneCode.GDPlayerObjects2) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Untitled_32sceneCode.asyncCallback12972844(runtimeScene, asyncObjectsList)), 12972844, asyncObjectsList);
}
}

}


};gdjs.Untitled_32sceneCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Untitled_32sceneCode.GDEnemyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPlayerObjects2Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDPlayerObjects2[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDPlayerObjects2[k] = gdjs.Untitled_32sceneCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDPlayerObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDPlayerObjects2 */
gdjs.Untitled_32sceneCode.GDExplosion1Objects2.length = 0;

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPlayerObjects2[i].hide();
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDExplosion1Objects2Objects, (( gdjs.Untitled_32sceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDPlayerObjects2[0].getCenterXInScene()), (( gdjs.Untitled_32sceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDPlayerObjects2[0].getCenterYInScene()), "");
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/ehh1.mp3", false, 100, 1);
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPlayerObjects2[i].setPosition(256,0);
}
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Untitled_32sceneCode.GDEnemyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPlayerObjects2Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDPlayerObjects2[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDPlayerObjects2[k] = gdjs.Untitled_32sceneCode.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDPlayerObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyObjects2 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyObjects2[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/spongebob.mp3", false, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("EnemyFlying"), gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPlayerObjects2Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyFlyingObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDPlayerObjects2 */
gdjs.Untitled_32sceneCode.GDExplosion1Objects2.length = 0;

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPlayerObjects2[i].hide();
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDExplosion1Objects2Objects, (( gdjs.Untitled_32sceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDPlayerObjects2[0].getCenterXInScene()), (( gdjs.Untitled_32sceneCode.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDPlayerObjects2[0].getCenterYInScene()), "");
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/ehh1.mp3", false, 100, 1);
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPlayerObjects2[i].setPosition(256,0);
}
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList4(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10828060);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/slime_squelch_1.ogg", false, 100, 1);
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyFlyingObjects1Objects = Hashtable.newFrom({"EnemyFlying": gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDLeftBObjects1Objects = Hashtable.newFrom({"LeftB": gdjs.Untitled_32sceneCode.GDLeftBObjects1});
gdjs.Untitled_32sceneCode.eventsList6 = function(runtimeScene) {

{

/* Reuse gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1 */
/* Reuse gdjs.Untitled_32sceneCode.GDLeftBObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyFlyingObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDLeftBObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i].returnVariable(gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i].getVariables().getFromIndex(0)).setString("right1");
}
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyFlyingObjects1Objects = Hashtable.newFrom({"EnemyFlying": gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDRightBObjects1Objects = Hashtable.newFrom({"RightB": gdjs.Untitled_32sceneCode.GDRightBObjects1});
gdjs.Untitled_32sceneCode.eventsList7 = function(runtimeScene) {

{

/* Reuse gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1 */
/* Reuse gdjs.Untitled_32sceneCode.GDRightBObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyFlyingObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDRightBObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i].returnVariable(gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i].getVariables().getFromIndex(0)).setString("left1");
}
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyFlyingObjects1Objects = Hashtable.newFrom({"EnemyFlying": gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Untitled_32sceneCode.GDPlayerObjects1});
gdjs.Untitled_32sceneCode.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LeftB"), gdjs.Untitled_32sceneCode.GDLeftBObjects1);
gdjs.copyArray(runtimeScene.getObjects("Left_Waypoint"), gdjs.Untitled_32sceneCode.GDLeft_9595WaypointObjects1);
gdjs.copyArray(runtimeScene.getObjects("RIght_Waypoint"), gdjs.Untitled_32sceneCode.GDRIght_9595WaypointObjects1);
gdjs.copyArray(runtimeScene.getObjects("RightB"), gdjs.Untitled_32sceneCode.GDRightBObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDLeft_9595WaypointObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDLeft_9595WaypointObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDRIght_9595WaypointObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDRIght_9595WaypointObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDLeftBObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDLeftBObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDRightBObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDRightBObjects1[i].hide();
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/bgmusic.mp3", false, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Untitled_32sceneCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPlayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDNewSpriteObjects1 */
gdjs.copyArray(runtimeScene.getObjects("thirst_bar"), gdjs.Untitled_32sceneCode.GDthirst_9595barObjects1);
gdjs.Untitled_32sceneCode.GDJuiceObjects1.length = 0;

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSpriteObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "assets/stone.mp3", false, 100, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDthirst_9595barObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDthirst_9595barObjects1[i].getBehavior("Text").setText("I have eaten " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString() + " Oat Vanilla Matcha Frappuccino");
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDJuiceObjects1Objects, (( gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDNewSpriteObjects1[0].getCenterXInScene()), (( gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length === 0 ) ? 0 :gdjs.Untitled_32sceneCode.GDNewSpriteObjects1[0].getCenterYInScene()), "");
}
}

}


{


gdjs.Untitled_32sceneCode.eventsList2(runtimeScene);
}


{


gdjs.Untitled_32sceneCode.eventsList5(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("EnemyFlying"), gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i].getVariableString(gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i].getVariables().getFromIndex(0)) == "left1" ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[k] = gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1 */
gdjs.copyArray(runtimeScene.getObjects("LeftB"), gdjs.Untitled_32sceneCode.GDLeftBObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i].addForceTowardObject((gdjs.Untitled_32sceneCode.GDLeftBObjects1.length !== 0 ? gdjs.Untitled_32sceneCode.GDLeftBObjects1[0] : null), 400, 0);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i].getBehavior("Flippable").flipX(false);
}
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList6(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("EnemyFlying"), gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i].getVariableString(gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i].getVariables().getFromIndex(0)) == "right1" ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[k] = gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1 */
gdjs.copyArray(runtimeScene.getObjects("RightB"), gdjs.Untitled_32sceneCode.GDRightBObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i].addForceTowardObject((gdjs.Untitled_32sceneCode.GDRightBObjects1.length !== 0 ? gdjs.Untitled_32sceneCode.GDRightBObjects1[0] : null), 400, 0);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i].getBehavior("Flippable").flipX(true);
}
}

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList7(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("EnemyFlying"), gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Untitled_32sceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDEnemyFlyingObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPlayerObjects1Objects, 250, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1 */
/* Reuse gdjs.Untitled_32sceneCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1[i].addForceTowardObject((gdjs.Untitled_32sceneCode.GDPlayerObjects1.length !== 0 ? gdjs.Untitled_32sceneCode.GDPlayerObjects1[0] : null), 100, 0);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 4);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Door"), gdjs.Untitled_32sceneCode.GDDoorObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDDoorObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDDoorObjects1[i].getBehavior("Animation").setAnimationName("Open");
}
}
}

}


};

gdjs.Untitled_32sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32sceneCode.GDPlayerObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDPlayerObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDPlayerObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDLeft_9595WaypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDLeft_9595WaypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDLeft_9595WaypointObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDRIght_9595WaypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDRIght_9595WaypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDRIght_9595WaypointObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDthirst_9595barObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDthirst_9595barObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDthirst_9595barObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDExplosion1Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDExplosion1Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDExplosion1Objects3.length = 0;
gdjs.Untitled_32sceneCode.GDJuiceObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDJuiceObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDJuiceObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDLeftBObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDLeftBObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDLeftBObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDRightBObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDRightBObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDRightBObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyFlying2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyFlying2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyFlying2Objects3.length = 0;
gdjs.Untitled_32sceneCode.GDDoorObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDDoorObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDDoorObjects3.length = 0;

gdjs.Untitled_32sceneCode.eventsList8(runtimeScene);
gdjs.Untitled_32sceneCode.GDPlayerObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDPlayerObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDPlayerObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDLeft_9595WaypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDLeft_9595WaypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDLeft_9595WaypointObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDRIght_9595WaypointObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDRIght_9595WaypointObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDRIght_9595WaypointObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDthirst_9595barObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDthirst_9595barObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDthirst_9595barObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDExplosion1Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDExplosion1Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDExplosion1Objects3.length = 0;
gdjs.Untitled_32sceneCode.GDJuiceObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDJuiceObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDJuiceObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyFlyingObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDLeftBObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDLeftBObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDLeftBObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDRightBObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDRightBObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDRightBObjects3.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyFlying2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyFlying2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDEnemyFlying2Objects3.length = 0;
gdjs.Untitled_32sceneCode.GDDoorObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDDoorObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDDoorObjects3.length = 0;


return;

}

gdjs['Untitled_32sceneCode'] = gdjs.Untitled_32sceneCode;
