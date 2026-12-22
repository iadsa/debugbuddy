#include <stdio.h>

int kurang(int a, int b) {
    return a - b;
}

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d\n", kurang(a, b));
    return 0;
}
