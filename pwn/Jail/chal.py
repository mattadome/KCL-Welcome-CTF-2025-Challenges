flg = open('flag.txt', 'r').read()
loop = True

while(loop):
    msg = input('say something: ')
    if(len(msg) > 6):
        print("too long...")
    else:
        try:
            exec(msg)
        except:
            print("don't break me!")
            continue
