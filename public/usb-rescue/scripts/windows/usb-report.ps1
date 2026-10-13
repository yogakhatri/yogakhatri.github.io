<#
.SYNOPSIS
  Read-only report for troubleshooting USB storage write protection on Windows.
.DESCRIPTION
  Lists disks and, optionally, partitions for one manually selected disk.
  Does not call Set-Disk, DiskPart, write to the registry, or alter any volume.
.NOTES
  Use in Windows PowerShell 5.1+ where the Storage module is available.
  Device IDs and serials are intentionally not printed by default.
#>
[CmdletBinding()]
param(
    [int]$DiskNumber = -1
)

$ErrorActionPreference = 'Stop'
if ($DiskNumber -lt -1) { throw 'DiskNumber must be >= 0, or omitted.' }
Write-Host 'USB write-protection recovery — READ-ONLY diagnostic report' -ForegroundColor Cyan
Write-Host 'No device will be erased or modified.'
Write-Host ''

try {
    if (-not (Get-Command Get-Disk -ErrorAction SilentlyContinue)) {
        throw 'Get-Disk is not available. Use Windows 10/11 with the Storage module or Disk Management.'
    }
    $disks = @(Get-Disk)
    if ($disks.Count -eq 0) { throw 'No storage disks were returned.' }

    Write-Host 'All disks (verify model, size and bus type):'
    $disks | Select-Object Number,FriendlyName,BusType,
        @{Name='SizeGiB'; Expression={ [math]::Round($_.Size / 1GB,2) }},
        IsReadOnly,IsOffline,OperationalStatus |
        Format-Table -AutoSize | Out-Host

    if ($DiskNumber -lt 0) {
        Write-Host 'Optional: rerun with -DiskNumber N to inspect partitions of a VERIFIED disk.'
        exit 0
    }

    $disk = Get-Disk -Number $DiskNumber -ErrorAction Stop
    Write-Host ("Selected disk {0} — {1}" -f $disk.Number,$disk.FriendlyName) -ForegroundColor Yellow
    $disk | Select-Object Number,FriendlyName,BusType,
        @{Name='SizeBytes'; Expression={$_.Size}},
        PartitionStyle,IsReadOnly,IsOffline,HealthStatus,OperationalStatus |
        Format-List | Out-Host

    if (Get-Command Get-Partition -ErrorAction SilentlyContinue) {
        Write-Host 'Partitions:'
        $parts = @(Get-Partition -DiskNumber $DiskNumber -ErrorAction Stop)
        if ($parts.Count) {
            $parts | Select-Object PartitionNumber,DriveLetter,
                @{Name='SizeGiB'; Expression={ [math]::Round($_.Size / 1GB,2) }},
                Type,IsReadOnly | Format-Table -AutoSize | Out-Host
        } else {
            Write-Host '(No partitions returned.)'
        }
    }
    Write-Host 'For the DiskPart current-state distinction, use: diskpart -> list disk -> select disk N -> attributes disk'
} catch {
    Write-Warning ("Unable to collect all information: {0}" -f $_.Exception.Message)
    Write-Host 'Fallback: Win+X -> Disk Management; Device Manager -> Disk drives -> Properties -> Details.'
    exit 1
}
