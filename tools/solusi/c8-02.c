#include <stdio.h>

float setengah(int x) {
    return x / 2.0;
}

int main() {
    int n;
    scanf("%d", &n);
    printf("%.2f\n", setengah(n));
    return 0;
}
