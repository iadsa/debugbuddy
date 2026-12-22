#include <stdio.h>

float luasLingkaran(float r);

int main() {
    float r;
    scanf("%f", &r);
    printf("%.2f\n", luasLingkaran(r));
    return 0;
}

float luasLingkaran(float r) {
    return 3.14 * r * r;
}
