import test, {chromium} from '@playwright/test'
import { channel } from 'diagnostics_channel'
test ("load url",async()=>{
    const browser = await chromium.launch({channel:; "chrome"})
    const context=
})