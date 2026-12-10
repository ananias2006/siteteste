import cyCatLogoEmblemImg from './images/cy_cat_logo_emblem_1796912486489.jpg';
import cyCatSuiteHospedagemImg from './images/cy_cat_suite_hospedagem_1796912487720.jpg';
import cyCatPlaygroundLazerImg from './images/cy_cat_playground_lazer_1796912488254.jpg';
import cyCatCuidadoCarinhoImg from './images/cy_cat_cuidado_carinho_1796912490118.jpg';
import cyCatLoungeSonecaImg from './images/cy_cat_lounge_soneca_1796912488186.jpg';
import cyCatContatoFelizImg from './images/cy_cat_contato_feliz_1796912488221.jpg';

const publicAsset = (relativePath: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\/+/, '')}`;
};

export const MEDIA_ASSETS = {
  heroVideo: publicAsset('assets/aistudio/sem_dar_zoom_bc5e5165_154ffe81.mp4'),
  brandLogo: cyCatLogoEmblemImg,
  cyWithCat: publicAsset('assets/aistudio/SaveClip.App_627147240_18335702407241753_7107919539713040597_n_5acef35c.jpg'),
  catWallPlaygroundReal: publicAsset('assets/aistudio/SaveClip.App_654020837_17983851854976241_1890644014149985991_n_8e153092.jpg'),
  suiteHospedagem: cyCatSuiteHospedagemImg,
  playgroundLazer: cyCatPlaygroundLazerImg,
  cuidadoCarinho: cyCatCuidadoCarinhoImg,
  loungeSoneca: cyCatLoungeSonecaImg,
  contatoFeliz: cyCatContatoFelizImg,
};
