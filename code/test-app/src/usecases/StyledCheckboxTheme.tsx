import { Check } from '@thestralui/local-icons'
import {
  Checkbox as ThestralUICheckbox,
  styled,
  Theme,
  View,
  withStaticProperties,
} from 'thestralui'

export const Checkbox = withStaticProperties(
  styled(ThestralUICheckbox, {
    theme: 'green',
    width: 20,
    height: 20,
    backgroundColor: 'background',
    borderColor: 'border-color',
    borderWidth: 1,
  }),
  {
    Indicator() {
      return (
        <ThestralUICheckbox.Indicator>
          <Check color="color-11" />
        </ThestralUICheckbox.Indicator>
      )
    },
  }
)

export const StyledCheckboxTheme = () => (
  <>
    <Checkbox testID="unchecked" theme="green">
      <Checkbox.Indicator />
    </Checkbox>
    <Checkbox testID="checked" defaultChecked={true} theme="green">
      <Checkbox.Indicator />
    </Checkbox>
    {/* what `activeTheme: 'brand'` is supposed to resolve to */}
    <Theme name="brand">
      <View testID="brand-reference" width={20} height={20} bg="background" />
    </Theme>
  </>
)
