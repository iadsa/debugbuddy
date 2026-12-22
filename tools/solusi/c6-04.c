#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    if (b != 0 && a / b > 10)
        printf("Besar\n");
    else
        printf("Kecil\n");
    return 0;
}
