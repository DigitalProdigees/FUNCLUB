import { TouchableOpacity } from 'react-native'
import React, {memo} from 'react'
import { Colors, Icons, Metrix } from '../config';

const RatingStars = ({rating, setRating, starSize=26, selectable}) => {
        let stars = [];
        for (let i = 1; i < 6; i++) {
          if (i <= rating) {
            stars.push(
              <TouchableOpacity
                disabled={!selectable}
                style={{marginHorizontal: Metrix.HorizontalSize(2)}}
                onPress={()=>setRating(i)}>
                <Icons.FontAwesome
                  name="star"
                  size={Metrix.customFontSize(starSize)}
                  color="#FF8A00"
                  style={{marginRight: 2}} />
              </TouchableOpacity>,
            );
          } else {
            stars.push(
              <TouchableOpacity
                disabled={!selectable}
                style={{marginHorizontal: Metrix.HorizontalSize(2)}}
                onPress={()=>setRating(i)}>
                <Icons.FontAwesome
                  name="star"
                  size={Metrix.customFontSize(starSize)}
                  color={Colors.borderGray}
                  style={{marginRight: 2}} />
              </TouchableOpacity>,
            );
          }
        }
        return stars;
}

export default memo(RatingStars);