import ZegoExpressEngine from 'zego-express-engine-reactnative';

const appID = 985711362;
const appSign = "cd283056877cf5b4ddd41c02229d4586bfa37dcb1155e357cf2aaad0306e8a31";

let engine = null;

export const createEngine = async () => {

  const profile = {
    appID: appID,
    appSign: appSign,
    scenario: 0, // 0 = GENERAL
  };

  engine = await ZegoExpressEngine.createEngineWithProfile(profile);

  console.log("Engine created successfully");

  return engine;
};

export const getEngine = () => engine;
