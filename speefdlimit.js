function checkspeed(speed)
{
    if (speed<=70)
    return "under speed limit";
    overspeed = speed-70;
    speedpoint = Math.floor(overspeed/5)
    if(speedpoint >=12)
    return "suspended"
    return "speedpoints "+speedpoint
}
console.log((checkspeed(71)))
console.log(checkspeed(70))
console.log(checkspeed(160))
