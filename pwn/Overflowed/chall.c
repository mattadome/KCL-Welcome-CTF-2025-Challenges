//gcc chall.c -o chall --fno-stack-protector
#include <stdlib.h>
#include<stdio.h>
#include <string.h>

int main(){
    char vuln [128] = "a big secret...";
    char buf [8];
    FILE *fptr;
    fptr = fopen("flag.txt", "r");
    char flag[100];
    fgets(flag, 100, fptr);

    printf("Enter Something: ");
    scanf("%s", buf);

    //This should be impossible to reach!!!
    if(strcmp(vuln, "ReggieDaBest") == 0){
        printf("%s", flag);
    }
    else{
        printf("%s", "Your Input Is: ");
        printf("%s", buf);
        printf("%s", "\n");
    }

    return 0;
}
