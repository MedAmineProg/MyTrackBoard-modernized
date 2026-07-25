import { Dimensions } from 'react-native';

import colors from './colors';
import fonts from './fonts';
import commonStyles from './common';

const { width } = Dimensions.get('window');

// Guideline sizes are based on a standard ~5" screen mobile device
const guidelineBaseWidth = 350;

const scale = (size) => (width / guidelineBaseWidth) * size;

export { colors, fonts, scale, commonStyles };
