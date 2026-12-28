from machine import Pin
import dht
import time
import urequests

sensor = dht.DHT22(Pin(4))
lampe = Pin(2, Pin.OUT)

while True:
    sensor.measure()
    t = sensor.temperature()
    if t > 26:
        lampe.on()
    else:
        lampe.off()
    try:
        antwort = urequests.post(
            "http://192.168.178.40:8080/messwert",
            data="raum=101;temp={:.1f}".format(t))
        antwort.close()
    except OSError:
        print("Server nicht erreichbar")
    time.sleep(60)
